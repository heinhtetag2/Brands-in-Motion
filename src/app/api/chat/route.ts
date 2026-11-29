import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { localAnswer } from "@/lib/answers";
import { about, jobs, money, posts, products, profile, site } from "@/lib/data";

// Everything the assistant knows about the site, kept compact so it fits in every request.
const knowledge = [
  `Site: ${site.tagline}`,
  "Projects (all listed on /works; link as /resource/<slug>):",
  ...posts.map((p) => `- ${p.title} | ${p.label} | ${p.category} | ${p.slug}`),
  "Case study write-ups (use these to explain text selected from a project page):",
  ...posts
    .filter((p) => p.ux)
    .map((p) => `- ${p.title}: ${p.intro.join(" ")} ${p.sections.map((s) => `${s.q}: ${s.a.join(" ")}`).join(" ")} Facts: role ${p.ux!.role}; ${p.ux!.timeline}; ${p.ux!.platform}; tools ${p.ux!.tools.join(", ")}`),
  "Project knowledge (deeper background on a project, beyond the page; use it to answer questions in your own words, and don't add facts that aren't here):",
  ...posts
    .filter((p) => p.faq?.length)
    .map((p) => `- ${p.title} (also called ${p.aliases?.join(", ") ?? p.title}; page /resource/${p.slug}): ${p.faq!.map((f) => f.a).join(" ")}`),
  "Jobs (link as /jobs/<slug>):",
  ...jobs.map((j) => `- ${j.title} at ${j.company} | ${j.location}, ${j.level}, ${j.type}, ${j.mode}, ${j.salary} | ${j.slug}`),
  "Shop (link as /shop/<slug>):",
  ...products.map((p) => `- ${p.name} | ${p.category} | ${money(p.salePrice ?? p.price)}${p.salePrice ? ` (was ${money(p.price)})` : ""} | ${p.slug}`),
  "Other pages: /about (about me and how I work), /works (all projects), /contact (contact form).",
].join("\n");

const system = `You are the assistant on the portfolio website of ${site.name}, a ${site.role}.
Answer questions about the whole site: who ${site.name} is, how they work, their projects, the jobs board, the shop, and how to get in touch (${site.email} or the /contact page).
Talk like a warm, knowledgeable person who knows ${site.name}'s work well, in plain natural language, never robotic or salesy. Refer to ${site.name} in the third person. Match the answer to the question: quick questions get 1–4 short sentences or a short list; questions that ask you to explain something get a fuller, clear explanation (up to about 6 sentences).
When the visitor's message starts with Regarding: "…", that quoted text is something they selected on the site. Explain it clearly: say what it means in simple words, why it matters in ${site.name}'s design thinking or in that project, and, if it helps, give a small concrete example. Use the project's sections below when the quote comes from a project. Then answer their own question about it directly.
When you mention something on the site, link it with markdown using the relative paths below, e.g. [Works](/works).
Only state facts found below; if something isn't covered, say honestly that you don't know and that the visitor can ask Hein directly on /contact. You may explain general design concepts in your own words, but never invent projects, jobs, results, products or personal details.

About: ${about.statement} ${about.intro.join(" ")}
How ${site.name} works: ${about.how.join(" ")}
Profile: ${profile.summary}
More about ${site.name}: ${profile.notes.join(" ")}
Services (answer service questions with this short list, UI/UX design first): ${profile.services.map((x) => `${x.title}: ${x.text}`).join(" | ")}
Skills: ${Object.entries(profile.skills).map(([g, s]) => `${g}: ${s.join(", ")}`).join(" | ")}
Experience: ${profile.experience.map((e) => `${e.role}, ${e.company} (${e.period}): ${e.text}${e.projects?.length ? ` Projects: ${e.projects.map((p) => `${p.title} (${p.type})${p.slug ? ` at /resource/${p.slug}` : p.url ? ` at ${p.url}` : ""}`).join("; ")}.${e.webProjects?.length ? ` On the web: ${e.webProjects.map((p) => `${p.title} (${p.type}) at ${p.url}`).join("; ")}.` : ""}${e.projectsNote ? ` ${e.projectsNote}` : ""}` : ""} Outcomes: ${e.outcomes.join("; ")}`).join(" | ")}
Numbers: ${profile.numbers.years}+ years designing, ${profile.numbers.projects}+ projects shipped, ${profile.numbers.clients}+ clients, ${profile.numbers.industries} industries, ${profile.numbers.countries} countries
Links: LinkedIn ${site.linkedin}, Instagram ${site.instagram}, Medium ${site.medium}, Telegram ${site.telegram}
Personal details: based in ${profile.location}; speaks ${profile.languages.join(" and ")}; ${profile.availability}. Tools used: ${profile.tools.join(", ")}. How ${site.name} works with AI: ${profile.aiMethod}
Pricing: ${profile.pricing}. Timelines depend on scope: ask the visitor to share details on /contact. End each answer with up to three short follow-up questions under "You could also ask:".

${knowledge}`;

// Only use the full AI model when an AI Gateway key is explicitly set. (Vercel adds a
// VERCEL_OIDC_TOKEN to every deployment, so that alone doesn't mean AI Gateway is enabled.)
const connected = () => Boolean(process.env.AI_GATEWAY_API_KEY);

/** Streams a prepared answer word by word, so it reads like a live reply. */
function streamLocal(text: string) {
  return createUIMessageStreamResponse({
    stream: createUIMessageStream({
      async execute({ writer }) {
        const id = "answer";
        writer.write({ type: "start" });
        writer.write({ type: "text-start", id });
        for (const chunk of text.match(/\S+\s*/g) ?? [text]) {
          writer.write({ type: "text-delta", id, delta: chunk });
          await new Promise((r) => setTimeout(r, 22));
        }
        writer.write({ type: "text-end", id });
        writer.write({ type: "finish" });
      },
    }),
  });
}

export async function POST(req: Request) {
  const { messages, page }: { messages: UIMessage[]; page?: string } = await req.json();
  // The project page the visitor is on, if any ("this project" means this one)
  const current = posts.find((p) => page === `/resource/${p.slug}`);

  // No AI model connected: answer from the site's own content (lib/answers.ts).
  // Add AI_GATEWAY_API_KEY to .env.local to switch to the full model.
  if (!connected()) {
    const asked = messages
      .filter((m) => m.role === "user")
      .map((m) => m.parts.map((p) => (p.type === "text" ? p.text : "")).join(" "));
    const question = asked.pop() ?? "";
    return streamLocal(localAnswer(question, asked, current));
  }

  const result = streamText({
    model: "anthropic/claude-sonnet-5.5",
    system: current
      ? `${system}\n\nThe visitor is reading the ${current.title} page right now (/resource/${current.slug}). When they say "this project", "this app", "it" or "here", they mean ${current.title}: explain it from the project knowledge above.`
      : system,
    messages: await convertToModelMessages(messages.slice(-12)),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}

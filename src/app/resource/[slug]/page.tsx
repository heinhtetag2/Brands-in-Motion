import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PostCard } from "@/components/PostCard";
import { ProjectHero } from "@/components/ProjectHero";
import { Reveal } from "@/components/Reveal";
import { SectionNav } from "@/components/SectionNav";
import { VideoBlock } from "@/components/VideoBlock";
import { getPost, posts, type Post } from "@/lib/data";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/resource/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.intro[0] } : {};
}

export default function Page({ params }: PageProps<"/resource/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <Article params={params} />
    </Suspense>
  );
}

// Column positions measured from the reference (as % of the content width)
const LEFT = "md:ml-[8.5%] md:w-[40%]";
const RIGHT = "md:ml-[51.3%] md:w-[40%]";

/** Real project images for one slot (stacked, each full width; tall ones are centred and narrower) */
function Shots({ post, slot }: { post: Post; slot: number }) {
  const shots = post.gallery?.[slot];
  if (!shots) return null;
  return (
    <div className="mt-[150px] space-y-[clamp(24px,4vw,60px)] max-md:mt-24">
      {shots.map((s) => (
        <div key={s.src} className={s.w / s.h < 1 ? "md:mx-auto md:w-[56%]" : ""}>
          <VideoBlock src={s.src} cover={s.src} alt={s.alt} still ratio={`${s.w} / ${s.h}`} />
        </div>
      ))}
    </div>
  );
}

async function Article({
  params,
}: {
  params: PageProps<"/resource/[slug]">["params"];
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const month = post.date.split(" ").slice(1).join(" ");
  const others = posts.filter((p) => p.slug !== post.slug);
  const related = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);

  return (
    <article>
      <SectionNav
        items={[
          ...post.sections.map((s, k) => ({ id: `s-${k}`, label: s.q })),
        ]}
      />
      <ProjectHero
        seed={`${post.image}-hero`}
        word={post.label.split(" ")[0]}
        client={post.label}
        title={post.title}
        image={post.hero}
        video={post.heroVideo}
        focusXl={post.heroFocusXl}
      />

      <header className="mt-[60px] flex flex-col gap-8 md:flex-row md:justify-between">
        <Reveal className="t-lg md:w-[48.7%]">
          <p>{post.category}</p>
          <p className="text-muted">{post.tags.filter((t) => t !== post.category).join(", ")}</p>
        </Reveal>
        <Reveal delay={0.1} className="t-lg md:w-[23%]">
          <p>Published</p>
          <p>{month}</p>
        </Reveal>
      </header>

      <div className="t-lg mt-[111px] space-y-[0.66em] md:ml-[42.7%] md:w-[48.7%]">
        {post.intro.map((p, k) => (
          <Reveal key={k}>
            <p>{p}</p>
          </Reveal>
        ))}
      </div>

      {post.ux && (
        <div className="t-lg mt-[60px] md:ml-[42.7%] md:w-[48.7%]">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#808080] pt-6">
            {[
              ["Role", post.ux.role],
              ["Timeline", post.ux.timeline],
              ["Platform", post.ux.platform],
              ["Tools", post.ux.tools.join(", ")],
            ].map(([k, v]) => (
              <Reveal key={k}>
                <dt className="text-muted">{k}</dt>
                <dd>{v}</dd>
              </Reveal>
            ))}
          </dl>
          {post.ux.prototype && (
          <Reveal delay={0.1} className="mt-10">
            <a
              href={post.ux.prototype.url}
              target="_blank"
              rel="noreferrer"
              className="pill w-[264px] max-w-full"
            >
              {post.ux.prototype.label ?? "Live prototype"}
              <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
          )}
        </div>
      )}

      {post.gallery ? (
        <Shots post={post} slot={0} />
      ) : (
      <div className="mt-[150px]">
        <VideoBlock
          src={`${post.image}-reel`}
          caption={post.reel?.caption ?? post.coverCaption ?? `Showreel — ${post.label}`}
          cover={post.reel?.poster ?? post.cover}
          video={post.reel?.src}
          ratio={post.reel ? (post.reel.ratio ?? `${post.reel.w} / ${post.reel.h}`) : undefined}
          word={post.label.split(" ")[0]}
        />
      </div>
      )}

      {post.sections.map((s, k) => {
        // Sections alternate sides; a section can pin itself with `side`
        const left = s.side ? s.side === "left" : k % 2 === 0;
        return (
          <section key={k} id={`s-${k}`} className="mt-[150px] scroll-mt-24">
            <div className={`t-lg ${left ? LEFT : RIGHT}`}>
              <Reveal>
                <p>
                  {s.q}
                </p>
              </Reveal>
              <hr className="mb-[44px] mt-[43px] border-[#808080]" />
              <div className="space-y-[0.66em]">
                {s.a.map((p, n) => (
                  <Reveal key={n}>
                    <p>{p}</p>
                  </Reveal>
                ))}
              </div>
              {s.q === "Outcome" && post.ux?.results && (
                <dl className="mt-10 grid grid-cols-3 gap-x-6">
                  {post.ux.results.map((r, i) => (
                    <Reveal key={r.label} delay={i * 0.08}>
                      <dd className="text-[clamp(1.5rem,2.44vw,2.82rem)] leading-none tracking-[-0.02em]">{r.value}</dd>
                      <dt className="mt-2 text-[0.72em] leading-[1.25] text-fg/60">{r.label}</dt>
                    </Reveal>
                  ))}
                </dl>
              )}
            </div>

            {s.quote && (
              <Reveal className={`mt-[150px] ${left ? RIGHT : LEFT}`}>
                <h2 className="t-h2">“{s.quote}”</h2>
              </Reveal>
            )}

            {post.gallery ? (
              <Shots post={post} slot={k + 1} />
            ) : k < post.sections.length - 1 && (
              <div className="mt-[150px]">
                {post.wide?.[k] ? (
                  <VideoBlock
                    src={post.wide[k].src}
                    cover={post.wide[k].src}
                    alt={post.wide[k].alt}
                    still
                  />
                ) : (
                  <VideoBlock
                    src={`${post.image}-wide-${k}`}
                    word={post.label.split(" ")[0]}
                  />
                )}
              </div>
            )}
          </section>
        );
      })}

      {/* Related projects: same category first, then the next ones in the list */}
      <section className="mt-[150px] max-md:mt-24">
        <hr className="border-[#808080]" />
        <Reveal className="flex items-baseline justify-between pb-[60px] pt-[60px] max-md:pt-10">
          <h2 className="t-h2">Explore related projects</h2>
          <Link href="/works" className="u-hover">
            All projects →
          </Link>
        </Reveal>
        <div className="grid gap-y-[60px] sm:grid-cols-2 sm:gap-x-[4vw] lg:grid-cols-3 lg:gap-x-[5vw]">
          {related.map((p) => (
            <PostCard key={p.slug} post={p} index={posts.indexOf(p)} />
          ))}
        </div>
      </section>
    </article>
  );
}

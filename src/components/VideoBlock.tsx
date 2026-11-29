"use client";

import { motion } from "motion/react";
import { MotionArt, type ArtStyle } from "./MotionArt";
import { easeExpo } from "./Reveal";

/**
 * Showreel / wide media block. Plays by itself (muted, looping) with no controls:
 * a real video, a still image, or the animated art as a stand-in.
 */
export function VideoBlock({
  src,
  ratio = "16 / 9",
  caption,
  word,
  style,
  cover,
  alt,
  video,
}: {
  src: string;
  ratio?: string;
  caption?: string;
  word?: string;
  style?: ArtStyle;
  /** Real image to show instead of the animated art (or the poster while a video loads) */
  cover?: string;
  /** Kept for older call sites; there are no play buttons any more */
  still?: boolean;
  alt?: string;
  /** Real video file: plays muted on a loop by itself */
  video?: string;
}) {
  return (
    <figure>
      <motion.div
        className="relative w-full overflow-hidden bg-black"
        style={{ aspectRatio: ratio }}
        // Same "window opens upward" entrance as the reference's images
        initial={{ opacity: 0, clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" }}
        whileInView={{ opacity: 1, clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: easeExpo }}
      >
        {video ? (
          <video
            src={video}
            poster={cover}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label={alt ?? caption}
            className="absolute inset-0 size-full object-cover"
          />
        ) : cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={alt ?? caption ?? ""} className="absolute inset-0 size-full object-cover" />
        ) : (
          <div className="absolute inset-0">
            <MotionArt seed={src} word={word} style={style} />
          </div>
        )}
      </motion.div>
      {caption && <figcaption className="mt-[18px]">{caption}</figcaption>}
    </figure>
  );
}

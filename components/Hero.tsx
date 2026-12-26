"use client";

import { getImageProps } from "next/image";
import { motion, type Variants } from "framer-motion";

/** MONA on the App Store (Apple ID 6832727367). */
export const APP_STORE_URL = "https://apps.apple.com/app/id6832727367";

// Hero photo. Phones and tablets get the original photo. Large landscape
// screens (laptops, desktops) get a wider copy — soft, out-of-focus
// scenery added on the left — anchored right, so the runner sits beside
// the centred text instead of behind it. Squarer screens (e.g. iPad
// landscape) keep the original, where the wide copy would crop him badly.
const WIDE_MEDIA = "(min-width: 1024px) and (min-aspect-ratio: 3/2)";
const HERO_ALT = "A trail runner striding along a misty mountain ridge";
const {
  props: { srcSet: heroWide },
} = getImageProps({
  alt: HERO_ALT,
  src: "/hero-trail-wide-v2.jpg",
  width: 3380,
  height: 1600,
  sizes: "100vw",
  quality: 75,
});
const {
  props: { srcSet: heroMobile, ...heroRest },
} = getImageProps({
  alt: HERO_ALT,
  src: "/hero-trail.jpg",
  width: 2400,
  height: 1600,
  sizes: "100vw",
  quality: 75,
  loading: "eager",
  fetchPriority: "high",
});

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  return (
    <section id="top" className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="relative min-h-[92svh] overflow-hidden rounded-[24px] sm:min-h-[94svh] sm:rounded-[36px]">
        {/* background photo with slow ken-burns drift */}
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <picture>
            <source media={WIDE_MEDIA} srcSet={heroWide} />
            <img
              {...heroRest}
              srcSet={heroMobile}
              alt={HERO_ALT}
              className="absolute inset-0 h-full w-full object-cover object-[68%_42%] [@media(min-width:1024px)_and_(min-aspect-ratio:3/2)]:object-right"
            />
          </picture>
        </motion.div>

        {/* legibility gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-black/20 to-black/55 [@media(min-width:1024px)_and_(min-aspect-ratio:3/2)]:to-black/25" />

        {/* content, centered */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 flex min-h-[92svh] flex-col items-center justify-center px-5 py-28 text-center sm:min-h-[94svh] sm:px-8"
        >
          <motion.span
            variants={item}
            className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md"
          >
            Now live on the App Store · Free on iPhone
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 max-w-3xl text-3xl font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Move &amp; Build
            <br />
            <span className="font-serif text-[2.75rem] italic font-medium normal-case leading-[1.1] tracking-normal text-accent sm:text-7xl md:text-[5.5rem]">
              Consistency
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-sm text-white/75 sm:text-base lg:max-w-none"
            data-testid="hero-intro"
          >
            MONA turns everyday movement into a habit.{" "}
            <br className="hidden lg:block" />
            Track your reps with AI, take on daily challenges, and see your
            progress — one workout at a time.
          </motion.p>

          <motion.div
            variants={item}
            id="join"
            className="mt-8 flex w-full flex-col items-center gap-3"
          >
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-app-store"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-black shadow-[0_10px_40px_rgba(200,255,61,0.35)] transition hover:brightness-105 active:scale-[0.98] sm:text-base"
            >
              Download free on the App Store
              <span aria-hidden="true">→</span>
            </a>
            <p className="text-xs text-white/60">For iPhone · No subscription</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

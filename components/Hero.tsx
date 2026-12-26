"use client";

import { getImageProps } from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { HeroWidgetsFloating, HeroWidgetsRow } from "./HeroWidgets";

/** MONA on the App Store (Apple ID 6832727367) — live since 27 Dec 2026. */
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
  const reduce = useReducedMotion();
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
          {/* after the zoom-in, a slow endless drift keeps the photo alive */}
          <motion.div
            className="absolute inset-0"
            animate={reduce ? undefined : { scale: [1, 1.045, 1], x: [0, -14, 0] }}
            transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 6 }}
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
        </motion.div>

        {/* soft lime light breathing behind the headline */}
        {!reduce && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[42%] h-[46vh] w-[70vw] max-w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[90px]"
            animate={{ opacity: [0.35, 0.8, 0.35], scale: [0.92, 1.06, 0.92] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        {/* legibility gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-black/20 to-black/55 [@media(min-width:1024px)_and_(min-aspect-ratio:3/2)]:to-black/25" />

        <HeroWidgetsFloating />

        {/* content, centered */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 flex min-h-[92svh] flex-col items-center justify-center px-5 py-28 text-center sm:min-h-[94svh] sm:px-8"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium max-[374px]:px-3 max-[374px]:text-[10.5px] text-white/90 backdrop-blur-md"
          >
            {/* "live" dot with a soft ping */}
            <span className="relative flex h-2 w-2" aria-hidden>
              {!reduce && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Now live on the App Store · Free on iPhone
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 max-w-3xl text-3xl font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Move &amp; Build
            <br />
            <span className="relative inline-block font-serif text-[2.75rem] italic font-medium normal-case leading-[1.1] tracking-normal text-accent sm:text-7xl md:text-[5.5rem]">
              Consistency
              {/* hand-drawn lime stroke under the word, drawn in once */}
              <svg
                className="pointer-events-none absolute -bottom-[0.12em] left-[3%] h-[0.22em] w-[97%] overflow-visible"
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                aria-hidden
              >
                <motion.path
                  d="M3 14 C 70 4, 150 3, 297 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: reduce ? 1 : 0, opacity: 0.85 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, delay: 0.9, ease: [0.65, 0, 0.35, 1] }}
                />
              </svg>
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
            <motion.a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-app-store"
              whileHover={reduce ? undefined : { y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-3 overflow-hidden whitespace-nowrap rounded-full bg-accent py-3 pl-7 pr-3 text-sm font-bold text-black max-[374px]:gap-2 max-[374px]:pl-5 max-[374px]:text-[13px] shadow-[0_14px_44px_-10px_rgba(200,255,61,0.7)] outline-none ring-accent/40 focus-visible:ring-4 sm:text-base"
            >
              {/* light sweeping across every few seconds */}
              {!reduce && (
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                  initial={{ x: "-150%" }}
                  animate={{ x: "400%" }}
                  transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.2, delay: 1.6 }}
                />
              )}
              <span className="relative">Download free on the App Store</span>
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-black text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden>
                  <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </motion.a>
            <p className="text-xs text-white/60">For iPhone · Free · English &amp; Latvian</p>
            <HeroWidgetsRow />
          </motion.div>
        </motion.div>

        {/* scroll cue */}
        <motion.a
          href="#about"
          aria-label="Scroll to What is MONA"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/55 transition-colors hover:text-white xl:flex"
        >
          Scroll
          <span className="flex h-9 w-5 justify-center rounded-full border border-white/35 pt-1.5">
            <motion.span
              className="h-1.5 w-1 rounded-full bg-accent"
              animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.a>
      </div>
    </section>
  );
}

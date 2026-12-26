"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { appDisplay, appSans } from "@/app/fonts/app-fonts";

// Small live cards around the hero text (launch, 27 Dec 2026), drawn like
// MONA's own widgets: the camera counting push-ups, a move streak lighting
// up day by day, a GPS run drawing its route, and a friends' leaderboard
// where "You" climbs from 3rd to 1st. Each plays on a loop; with "reduce
// motion" on they show their finished state and stay still.
//
// Wide screens (xl+) get the four cards floating beside the text, clear of
// the runner, drifting with the mouse at different depths. Smaller screens
// get the four as a 2 × 2 grid of compact cards under the button.

const LIME = "#C8FF3D";
const EASE = [0.16, 1, 0.3, 1] as const;

/** Counts 0 → `to` one step every `stepMs`, holds, then starts again. */
function useLoopCount(to: number, stepMs: number, holdMs: number, reduce: boolean | null) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) return;
    let v = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (v < to) {
        v += 1;
        setN(v);
        t = setTimeout(tick, stepMs);
      } else {
        t = setTimeout(() => {
          v = 0;
          setN(0);
          t = setTimeout(tick, stepMs * 3);
        }, holdMs);
      }
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, [to, stepMs, holdMs, reduce]);
  return reduce ? to : n;
}

const card =
  "text-left whitespace-nowrap rounded-[22px] border border-white/10 bg-[#0b0f0a]/80 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md";

/** Gentle up-and-down float, each card on its own rhythm. */
function Float({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      <motion.div
        className="h-full"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5 + delay * 2, repeat: Infinity, ease: "easeInOut", delay: delay + 0.9 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function RepCard({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion();
  const goal = 30;
  const n = useLoopCount(goal, 230, 2200, reduce);
  const r = compact ? 16 : 27;
  const c = 2 * Math.PI * r;
  const size = (r + 5) * 2;
  return (
    <div className={`${card} flex items-center ${compact ? "h-full w-full gap-2.5 p-3" : "gap-3 p-4 pr-6"}`} data-testid="hero-widget-reps">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={LIME}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - n / goal)}
            style={{ transition: "stroke-dashoffset 220ms linear", filter: "drop-shadow(0 0 6px rgba(200,255,61,0.55))" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
          <span className={`${appDisplay.className} font-semibold tabular-nums text-white ${compact ? "text-[17px]" : "text-[21px]"}`}>{n}</span>
          <span className={`${appSans.className} mt-0.5 text-[9px] text-white/50`}>/{goal}</span>
        </div>
      </div>
      <div className={appSans.className}>
        <div className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/50">
          {compact ? "Camera" : n >= goal ? "Goal reached" : "Counting"}
        </div>
        <div className={`font-medium text-white ${compact ? "text-[13px]" : "text-[15px]"}`}>Push-ups</div>
        <div className="text-[11px]" style={{ color: LIME }}>
          {compact ? (n >= goal ? "Done!" : "counting…") : "Camera counts"}
        </div>
      </div>
    </div>
  );
}

function StreakCard({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion();
  // Days light one by one; the last one rolls the streak 11 → 12.
  const lit = useLoopCount(7, 420, 2600, reduce);
  const days = 11 + (lit >= 7 ? 1 : 0);
  return (
    <div className={`${card} ${compact ? "h-full w-full p-3" : "p-4"}`} data-testid="hero-widget-streak">
      <div className="flex items-start justify-between gap-2">
        <div className="leading-none">
          <motion.span
            key={days}
            initial={reduce ? false : { y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.35, ease: EASE }}
            className={`${appDisplay.className} inline-block font-semibold tabular-nums text-white ${compact ? "text-[26px]" : "text-[34px]"}`}
          >
            {days}
          </motion.span>
          <div className={`${appSans.className} mt-1 text-[11px] text-white/60`}>day move streak</div>
        </div>
        <motion.svg
          viewBox="0 0 24 24"
          width={compact ? 20 : 24}
          height={compact ? 20 : 24}
          aria-hidden
          className="shrink-0"
          animate={reduce ? undefined : { scale: [1, 1.12, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ filter: "drop-shadow(0 0 6px rgba(255,138,40,0.6))" }}
        >
          <path
            fill="#FF8A28"
            d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"
          />
        </motion.svg>
      </div>
      <div className={`mt-3 flex ${compact ? "gap-1" : "gap-1.5"}`}>
        {Array.from({ length: 7 }, (_, i) => (
          <span
            key={i}
            className={`rounded-full transition-colors duration-300 ${compact ? "h-[14px] w-[10px]" : "h-[18px] w-[12px]"}`}
            style={{
              background: i < lit ? LIME : "rgba(255,255,255,0.1)",
              boxShadow: i < lit ? "0 0 8px rgba(200,255,61,0.45)" : "none",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function RunCard({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion();
  // 0.00 → 5.24 km in steps of 0.04 km.
  const steps = useLoopCount(131, 45, 2400, reduce);
  const p = steps / 131;
  const km = (steps * 0.04).toFixed(2);
  return (
    <div className={`${card} ${compact ? "h-full w-full p-3" : "w-[240px] p-4"}`} data-testid="hero-widget-run">
      <div className={`${appSans.className} flex items-center justify-between gap-2 text-[9px] font-medium uppercase tracking-[0.2em] text-white/50`}>
        <span>{compact ? "Run · GPS" : "Morning run · GPS"}</span>
        {compact ? (
          <Route p={p} className="h-[18px] w-[34px]" />
        ) : (
          <span className="rounded-full px-2 py-0.5 text-[9px] tracking-normal" style={{ color: LIME, background: "rgba(200,255,61,0.12)" }}>
            50 km
          </span>
        )}
      </div>
      <div className="mt-2 flex items-end justify-between gap-2">
        <div className="flex items-baseline gap-1.5">
          <span className={`${appDisplay.className} font-semibold tabular-nums leading-none text-white ${compact ? "text-[24px]" : "text-[32px]"}`}>{km}</span>
          <span className={`${appSans.className} text-[12px] text-white/60`}>km</span>
        </div>
        {!compact && <Route p={p} className="h-[34px] w-[64px]" />}
      </div>
      <div className="mt-3 h-[6px] overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full" style={{ width: `${p * 64}%`, background: LIME, transition: "width 60ms linear" }} />
      </div>
    </div>
  );
}

function Route({ p, className }: { p: number; className: string }) {
  return (
    <svg viewBox="0 0 64 34" className={className} aria-hidden>
      <path
        d="M4 28 C 12 30, 14 14, 24 16 S 34 30, 42 22 S 50 6, 60 6"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M4 28 C 12 30, 14 14, 24 16 S 34 30, 42 22 S 50 6, 60 6"
        fill="none"
        stroke={LIME}
        strokeWidth="3"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - p}
        style={{ filter: "drop-shadow(0 0 4px rgba(200,255,61,0.6))" }}
      />
    </svg>
  );
}

type Racer = { name: string; reps: number; you?: boolean; tint: string };

function LeaderCard({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion();
  // "You" goes 84 → 132 reps, passing Jonas (96) and Laura (120).
  const step = useLoopCount(24, 160, 2600, reduce);
  const racers: Racer[] = [
    { name: "Laura", reps: 120, tint: "#C8FF3D" },
    { name: "Jonas", reps: 96, tint: "#7DD3FC" },
    { name: "You", reps: 84 + step * 2, you: true, tint: "#FFFFFF" },
  ].sort((a, b) => b.reps - a.reps);
  const rows = compact ? racers.slice(0, 3) : racers;
  return (
    <div className={`${card} ${compact ? "h-full w-full p-3" : "w-[250px] p-4"}`} data-testid="hero-widget-leaderboard">
      <div className={`${appSans.className} text-[9px] font-medium uppercase tracking-[0.2em] text-white/50`}>
        {compact ? "Leaderboard" : "Leaderboard · today"}
      </div>
      <ul className={`${appSans.className} mt-2 ${compact ? "space-y-1" : "space-y-1.5"}`}>
        {rows.map((r, i) => (
          <motion.li
            key={r.name}
            layout={!reduce}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className={`flex items-center gap-2 rounded-xl ${compact ? "px-1.5 py-1" : "px-2 py-1.5"} ${r.you ? "bg-[rgba(200,255,61,0.14)]" : ""}`}
          >
            <span className="w-3 text-[10px] tabular-nums text-white/45">{i + 1}</span>
            <span
              className={`flex shrink-0 items-center justify-center rounded-full text-[9px] font-semibold text-black ${compact ? "h-4 w-4" : "h-5 w-5"}`}
              style={{ background: r.tint }}
            >
              {r.name[0]}
            </span>
            <span className={`${compact ? "text-[11px]" : "text-[13px]"} ${r.you ? "font-semibold text-white" : "text-white/80"}`}>{r.name}</span>
            <span
              className={`ml-auto tabular-nums ${compact ? "text-[11px]" : "text-[13px]"} font-semibold`}
              style={{ color: r.you ? LIME : "rgba(255,255,255,0.85)" }}
            >
              {r.reps}
            </span>
            {i === 0 && !compact && (
              <span aria-hidden className="text-[11px]">
                👑
              </span>
            )}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** Follows the mouse (−1…1 on each axis), springy; still for reduced motion
 *  and on touch screens, where there is no mouse. */
function usePointer(reduce: boolean | null) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1);
      y.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, y]);
  return {
    x: useSpring(x, { stiffness: 60, damping: 18, mass: 0.6 }),
    y: useSpring(y, { stiffness: 60, damping: 18, mass: 0.6 }),
  };
}

/** A card layer that moves with the mouse; `depth` in px at the edge. */
function Depth({ p, depth, children }: { p: { x: MotionValue<number>; y: MotionValue<number> }; depth: number; children: React.ReactNode }) {
  const tx = useTransform(p.x, (v) => v * depth);
  const ty = useTransform(p.y, (v) => v * depth);
  return <motion.div style={{ x: tx, y: ty }}>{children}</motion.div>;
}

/** Four cards floating beside the hero text — wide screens only. */
export function HeroWidgetsFloating() {
  const reduce = useReducedMotion();
  const p = usePointer(reduce);
  return (
    <div className="pointer-events-none absolute inset-0 z-[5] hidden xl:block" aria-hidden>
      <Float delay={0.9} className="absolute left-[4%] top-[24%]">
        <Depth p={p} depth={-18}>
          <RepCard />
        </Depth>
      </Float>
      <Float delay={1.35} className="absolute left-[6%] top-[64%]">
        <Depth p={p} depth={-10}>
          <LeaderCard />
        </Depth>
      </Float>
      <Float delay={1.05} className="absolute right-[4%] top-[16%]">
        <Depth p={p} depth={14}>
          <StreakCard />
        </Depth>
      </Float>
      <Float delay={1.2} className="absolute right-[3%] top-[63%]">
        <Depth p={p} depth={22}>
          <RunCard />
        </Depth>
      </Float>
    </div>
  );
}

/** Four compact cards in a 2 × 2 grid under the button — below xl. */
export function HeroWidgetsRow() {
  return (
    <div
      className="pointer-events-none mx-auto mt-10 grid w-full max-w-[360px] grid-cols-2 gap-3 max-[359px]:-mx-2 max-[359px]:w-[calc(100%+1rem)] max-[359px]:gap-2 sm:max-w-[420px] xl:hidden"
      aria-hidden
    >
      <Float delay={0.9} className="h-full">
        <RepCard compact />
      </Float>
      <Float delay={1.05} className="h-full">
        <StreakCard compact />
      </Float>
      <Float delay={1.2} className="h-full">
        <LeaderCard compact />
      </Float>
      <Float delay={1.35} className="h-full">
        <RunCard compact />
      </Float>
    </div>
  );
}

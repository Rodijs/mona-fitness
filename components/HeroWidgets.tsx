"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { appDisplay, appSans } from "@/app/fonts/app-fonts";

// Small live cards around the hero text (launch, 27 Dec 2026), drawn like
// MONA's own widgets: the camera counting push-ups, a move streak lighting
// up day by day, and a GPS run ticking up. Each plays on a loop; with
// "reduce motion" on they show their finished state and stay still.
//
// Wide screens (xl+) get the three cards floating beside the text, clear of
// the runner. Smaller screens get two compact cards in a row under the
// button, where the hero has empty space.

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
  const r = compact ? 22 : 27;
  const c = 2 * Math.PI * r;
  const size = (r + 5) * 2;
  return (
    <div className={`${card} flex items-center gap-3 ${compact ? "p-3 pr-4" : "p-4 pr-6"}`} data-testid="hero-widget-reps">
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
        <div className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/50">{n >= goal ? "Goal reached" : "Counting"}</div>
        <div className={`font-medium text-white ${compact ? "text-[13px]" : "text-[15px]"}`}>Push-ups</div>
        <div className="text-[11px]" style={{ color: LIME }}>
          Camera counts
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
    <div className={`${card} ${compact ? "p-3" : "p-4"}`} data-testid="hero-widget-streak">
      <div className="flex items-start justify-between gap-4">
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

function RunCard() {
  const reduce = useReducedMotion();
  // 0.00 → 5.24 km in steps of 0.04 km.
  const steps = useLoopCount(131, 45, 2400, reduce);
  const km = (steps * 0.04).toFixed(2);
  return (
    <div className={`${card} w-[230px] p-4`} data-testid="hero-widget-run">
      <div className={`${appSans.className} flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.2em] text-white/50`}>
        <span>Morning run · GPS</span>
        <span className="rounded-full px-2 py-0.5 text-[9px] tracking-normal" style={{ color: LIME, background: "rgba(200,255,61,0.12)" }}>
          50 km
        </span>
      </div>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className={`${appDisplay.className} text-[32px] font-semibold tabular-nums leading-none text-white`}>{km}</span>
        <span className={`${appSans.className} text-[12px] text-white/60`}>km</span>
      </div>
      <div className="mt-3 h-[6px] overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full"
          style={{ width: `${(steps / 131) * 64}%`, background: LIME, transition: "width 60ms linear" }}
        />
      </div>
    </div>
  );
}

/** Three cards floating beside the hero text — wide screens only. */
export function HeroWidgetsFloating() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[5] hidden xl:block" aria-hidden>
      <Float delay={0.9} className="absolute left-[4%] top-[30%]">
        <RepCard />
      </Float>
      <Float delay={1.2} className="absolute left-[5%] top-[66%]">
        <RunCard />
      </Float>
      <Float delay={1.05} className="absolute right-[4%] top-[17%]">
        <StreakCard />
      </Float>
    </div>
  );
}

/** Two compact cards in a row under the button — screens below xl. */
export function HeroWidgetsRow() {
  return (
    <div className="pointer-events-none mt-10 flex origin-top items-stretch justify-center gap-3 max-[399px]:scale-[0.88] max-[359px]:scale-[0.8] xl:hidden" aria-hidden>
      <Float delay={0.9}>
        <RepCard compact />
      </Float>
      <Float delay={1.05}>
        <StreakCard compact />
      </Float>
    </div>
  );
}

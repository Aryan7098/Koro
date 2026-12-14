'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeftIcon } from './icons';
import SoccerBall from './SoccerBall';

// Shared header for role pages, styled as a TV broadcast score bug:
// [ball KORO | ROLE] [● LIVE hh:mm] with the role's accent as the underline
// stripe. Right-hand slot for actions (sign out, language picker, …).

type Props = {
  title: string;
  gradient: string; // e.g. 'from-sky-300 to-cyan-400'
  subtitle?: React.ReactNode;
  right?: React.ReactNode;
};

function useClock() {
  // Rendered after mount only, so server and client HTML match.
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setNow(fmt());
    const iv = setInterval(() => setNow(fmt()), 15000);
    return () => clearInterval(iv);
  }, []);
  return now;
}

export default function RoleHeader({ title, gradient, subtitle, right }: Props) {
  const reduceMotion = useReducedMotion();
  const now = useClock();
  return (
    <header className="flex items-start justify-between gap-3 mb-6 flex-wrap">
      <div>
        <Link
          href="/"
          className="flex w-fit items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-300 transition group"
        >
          <ArrowLeftIcon size={14} className="transition-transform group-hover:-translate-x-0.5" />
          matchday home
        </Link>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 inline-flex items-stretch rounded-md overflow-hidden shadow-floodlight relative"
        >
          <span className="flex items-center gap-2 px-3 bg-[#f1f7f2] text-night-950 font-scoreboard text-xl">
            <SoccerBall size={18} surface="#f1f7f2" panel="#030a06" />
            KORO
          </span>
          <h1 className="px-4 py-1 bg-night-900/95 text-white font-scoreboard text-4xl leading-tight border-y border-r border-white/10">
            {title}
          </h1>
          <span className="flex items-center gap-1.5 px-3 bg-red-600 text-white font-scoreboard text-lg">
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-white animate-ping-ring" />
              <span className="relative w-2 h-2 rounded-full bg-white" />
            </span>
            LIVE
            {now && <span className="ml-1 tabular-nums opacity-90">{now}</span>}
          </span>
          <span className={`absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r ${gradient}`} aria-hidden="true" />
        </motion.div>
        {subtitle && <div className="text-xs text-slate-400 mt-2">{subtitle}</div>}
      </div>
      {right && <div className="flex items-center gap-2 pt-5">{right}</div>}
    </header>
  );
}

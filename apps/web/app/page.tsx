'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import StatsTicker from '../components/StatsTicker';
import {
  ArrowRightIcon,
  HeadsetIcon,
  RadarIcon,
  UsersIcon,
  VestIcon,
} from '../components/icons';

const roles = [
  {
    href: '/fan',
    title: 'Fan',
    desc: 'Report what you see and get guidance in your language',
    Icon: UsersIcon,
  },
  {
    href: '/volunteer',
    title: 'Volunteer',
    desc: 'Verify reports, complete dispatched tasks, submit evidence',
    Icon: VestIcon,
  },
  {
    href: '/staff',
    title: 'Staff',
    desc: 'Dispatch, authorize safety-critical events, notify fans',
    Icon: HeadsetIcon,
  },
  {
    href: '/organizer',
    title: 'Organizer',
    desc: 'Live venue map, metrics and patterns across the match',
    Icon: RadarIcon,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Home() {
  const reduceMotion = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, ease: EASE, delay },
  });

  return (
    <main className="min-h-screen px-6 sm:px-8 py-6 max-w-6xl mx-auto">
      <nav className="flex items-center justify-between h-12">
        <span className="font-scoreboard text-2xl text-slate-100">KORO</span>
        <div className="flex items-center gap-6 text-sm">
          <span className="hidden sm:inline text-slate-400">FIFA World Cup 2026 · MetLife Stadium</span>
          <Link href="/staff" className="text-slate-300 hover:text-slate-100 transition-colors">
            Staff sign-in
          </Link>
        </div>
      </nav>

      <section className="grid lg:grid-cols-[5fr_6fr] gap-10 lg:gap-12 items-center py-12 lg:py-20">
        <motion.div {...rise(0)}>
          <h1 className="font-scoreboard text-6xl sm:text-7xl leading-[0.95] text-slate-100">
            One live picture of the stadium
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-400 max-w-xl">
            80,000 fans, four hundred volunteers and dozens of staff report what they see, in any
            language. Koro fuses those reports into one trusted picture and tells each of them what
            to do next.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/fan"
              className="inline-flex items-center gap-2 h-12 px-5 rounded-lg bg-slate-100 text-slate-950 font-medium hover:bg-white transition-colors active:scale-[0.98]"
            >
              Report as a fan
              <ArrowRightIcon size={16} />
            </Link>
            <Link
              href="/organizer"
              className="inline-flex items-center h-12 px-5 rounded-lg border border-white/10 bg-slate-900 text-slate-100 hover:bg-slate-800 transition-colors"
            >
              Open the venue map
            </Link>
          </div>
        </motion.div>

        <motion.div {...rise(0.08)}>
          <StatsTicker />
        </motion.div>
      </section>

      <section aria-labelledby="roles-heading" className="pb-16">
        <h2 id="roles-heading" className="text-sm text-slate-400 mb-4">
          Pick your side of the stadium
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {roles.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="group p-5 rounded-xl card-glass hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-2.5 text-slate-100">
                <r.Icon size={18} className="text-slate-400" />
                <span className="font-medium">{r.title}</span>
                <ArrowRightIcon
                  size={16}
                  className="ml-auto text-slate-500 group-hover:text-slate-100 transition-colors"
                />
              </div>
              <p className="mt-2 text-sm leading-5 text-slate-400">{r.desc}</p>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate-500">
          Reports and guidance in English, Español, Français, العربية, Português and 한국어
        </p>
      </section>
    </main>
  );
}

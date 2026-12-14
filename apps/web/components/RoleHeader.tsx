'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowLeftIcon } from './icons';

// Shared header for role pages. The signature is a flat broadcast score bug:
// [KORO | ROLE | ● 19:42], the clock showing the venue is live right now.
// Right-hand slot for actions (sign out, language picker, …).

type Props = {
  title: string;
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

export default function RoleHeader({ title, subtitle, right }: Props) {
  const now = useClock();
  return (
    <header className="flex items-start justify-between gap-4 mb-8 flex-wrap">
      <div>
        <Link
          href="/"
          className="flex w-fit items-center gap-2 text-sm text-slate-400 hover:text-slate-100 transition-colors"
        >
          <ArrowLeftIcon size={16} />
          Matchday home
        </Link>
        <div className="mt-3 inline-flex items-stretch h-10 rounded-lg overflow-hidden border border-white/10">
          <span className="flex items-center px-3 bg-slate-100 text-slate-950 font-scoreboard text-xl">KORO</span>
          <h1 className="flex items-center px-4 bg-slate-900 text-slate-100 font-scoreboard text-3xl">{title}</h1>
          <span className="flex items-center gap-2 px-3 bg-slate-800 text-slate-300 text-sm tabular-nums">
            <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true" />
            Live{now && <span className="text-slate-400">{now}</span>}
          </span>
        </div>
        {subtitle && <div className="text-sm text-slate-400 mt-2">{subtitle}</div>}
      </div>
      {right && <div className="flex items-center gap-2 pt-7">{right}</div>}
    </header>
  );
}

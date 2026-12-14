'use client';

import { useEffect, useState } from 'react';
import { PublicStats, publicStats } from '../lib/api';
import PitchLines from './PitchLines';

// The landing page's one rich moment: the pitch as a tactics board, chalk lines
// on mown grass, with the venue's real live figures set on it like a scoreboard.

function Figure({ label, value }: { label: string; value: number | undefined }) {
  return (
    <div>
      <div className="font-scoreboard text-4xl leading-none text-white tabular-nums">
        {value === undefined ? '–' : value.toLocaleString()}
      </div>
      <div className="mt-1 text-sm text-white/70">{label}</div>
    </div>
  );
}

export default function StatsTicker() {
  const [stats, setStats] = useState<PublicStats | null>(null);

  useEffect(() => {
    let stopped = false;
    async function tick() {
      try {
        const s = await publicStats();
        if (!stopped) setStats(s);
      } catch {}
    }
    tick();
    const iv = setInterval(tick, 15000);
    return () => {
      stopped = true;
      clearInterval(iv);
    };
  }, []);

  return (
    <div
      className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[1050/680]"
      style={{
        background: 'repeating-linear-gradient(90deg, #14532d 0 9.09%, #166534 9.09% 18.18%)',
      }}
    >
      <PitchLines animate={false} strokeWidth={3} className="absolute inset-0 w-full h-full text-white/55" />
      <div className="absolute inset-x-0 top-0 p-5 flex items-center gap-2 text-sm text-white/80">
        <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true" />
        Live at MetLife Stadium
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-gradient-to-t from-black/70 to-transparent pt-12">
        <Figure label="Open right now" value={stats?.events_open_now} />
        <Figure label="Reports in 24h" value={stats?.reports_seen_24h} />
        <Figure label="Resolved in 24h" value={stats?.events_resolved_24h} />
        <Figure label="Languages in 24h" value={stats?.languages_seen_24h} />
      </div>
    </div>
  );
}

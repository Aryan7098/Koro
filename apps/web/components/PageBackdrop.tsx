'use client';

import PitchLines from './PitchLines';

// Fixed backdrop for role pages: you're looking down on a floodlit pitch at
// night. Mown turf stripes, chalk markings, the crowd in the stands along the
// top, four floodlight pylons, and one pool of the role's accent light.
// Sits at -z-10 so page content needs no z-index gymnastics.

const ACCENTS = {
  sky: '#0284c7',
  emerald: '#0d9488',
  amber: '#b45309',
  purple: '#7c3aed',
  cyan: '#0891b2',
} as const;

export type Accent = keyof typeof ACCENTS;

// The stands + roofline floodlights, shared with the landing page.
export function Stands() {
  return (
    <>
      <div
        className="absolute top-0 inset-x-0 h-40 crowd opacity-30"
        style={{
          maskImage: 'linear-gradient(180deg, black, transparent)',
          WebkitMaskImage: 'linear-gradient(180deg, black, transparent)',
        }}
      />
      {/* Floodlight pylons: a hot core and a wide halo at each corner of the roof */}
      {['left-[6%]', 'left-[94%]'].map((pos) => (
        <div key={pos} className={`absolute -top-10 ${pos} w-[420px] h-[420px] -translate-x-1/2`}>
          <div
            className="absolute inset-0 rounded-full animate-led-flicker"
            style={{ background: 'radial-gradient(circle, rgba(241,247,242,0.22), transparent 60%)' }}
          />
          <div className="absolute left-1/2 top-1/4 w-3 h-3 -translate-x-1/2 rounded-full bg-white/80 blur-[2px] shadow-[0_0_30px_10px_rgba(241,247,242,0.35)]" />
        </div>
      ))}
    </>
  );
}

export default function PageBackdrop({ accent = 'emerald' }: { accent?: Accent }) {
  const color = ACCENTS[accent];
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-night-950" aria-hidden="true">
      <div className="absolute inset-0 turf-stripes" />
      <PitchLines
        animate={false}
        strokeWidth={2.5}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140vmax] max-w-none text-[#f1f7f2] opacity-[0.07]"
      />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[700px] rounded-full blur-3xl opacity-20 animate-blob"
        style={{ background: `radial-gradient(circle at 50% 40%, ${color}, transparent 62%)` }}
      />
      {/* Vignette: floodlit centre, dark stadium bowl at the edges */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 75% 65% at 50% 45%, transparent 35%, rgba(3,10,6,0.8) 100%)' }}
      />
      <Stands />
    </div>
  );
}

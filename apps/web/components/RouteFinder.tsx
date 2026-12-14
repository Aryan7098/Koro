'use client';

import { useState, type ComponentType } from 'react';
import { ActiveEvent, Me, VenueNode, planRoute } from '../lib/api';
import { ArrowRightIcon, BurgerIcon, GateIcon, MedicalIcon, RestroomIcon, type IconProps } from './icons';

// `category` is what /venue/plan maps to a target node type (see pathplan.TARGET_TYPE_BY_CATEGORY).
const DESTINATIONS: { category: string; target: string; label: string; Icon: ComponentType<IconProps> }[] = [
  { category: 'restroom', target: 'restroom', label: 'Restroom', Icon: RestroomIcon },
  { category: 'vendor', target: 'vendor', label: 'Food & drink', Icon: BurgerIcon },
  { category: 'medical', target: 'medical', label: 'First aid', Icon: MedicalIcon },
  { category: 'gate', target: 'gate', label: 'Gate', Icon: GateIcon },
  { category: 'crowd', target: 'exit', label: 'Exit', Icon: ArrowRightIcon },
];

// Incident categories whose node a route to that target type should steer around.
const AVOID_FOR: Record<string, string[]> = {
  restroom: ['spill', 'restroom', 'smell'],
  vendor: ['vendor'],
  gate: ['gate', 'crowd'],
  exit: ['crowd', 'security', 'structural'],
  medical: [],
};

type Route = Awaited<ReturnType<typeof planRoute>>;

type Props = {
  fromId: string;
  me: Me | null;
  active: ActiveEvent[];
  nodesById: Map<string, VenueNode>;
};

export default function RouteFinder({ fromId, me, active, nodesById }: Props) {
  const [busy, setBusy] = useState<string | null>(null);
  const [route, setRoute] = useState<Route | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function go(d: (typeof DESTINATIONS)[number]) {
    setBusy(d.category);
    setError(null);
    // shortcut: the planner avoids one node only, so we pass the first matching incident.
    const avoid = active.find((e) => AVOID_FOR[d.target].includes(e.category) && e.node_id !== fromId);
    try {
      const r = await planRoute({
        from_id: fromId,
        category: d.category,
        avoid_id: avoid?.node_id,
        mobility: !!me?.accessibility_profile?.mobility,
        sensory: !!me?.accessibility_profile?.sensory,
      });
      setRoute(r);
    } catch (e: any) {
      setRoute(null);
      setError(`Couldn't plan a route: ${e.message}`);
    } finally {
      setBusy(null);
    }
  }

  if (!fromId) {
    return <div className="text-sm text-slate-500 italic">Pick where you are above to get directions.</div>;
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {DESTINATIONS.map((d) => (
          <button
            key={d.category}
            type="button"
            onClick={() => go(d)}
            disabled={!!busy}
            aria-busy={busy === d.category}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-slate-700 bg-slate-900/40 hover:border-emerald-500 hover:bg-slate-800/50 text-sm text-slate-200 transition-colors disabled:opacity-50"
          >
            <d.Icon size={16} className="text-emerald-300" />
            {busy === d.category ? 'Finding…' : d.label}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {error && <div className="mt-3 text-sm text-red-300">{error}</div>}
        {route && (
          <div className="mt-3 p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/60">
            {route.node_path.length === 0 ? (
              <div className="text-sm text-slate-300">{route.reason}</div>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-2 text-xs">
                  <span className="text-emerald-300 font-medium">To {route.node_names[route.node_names.length - 1]}</span>
                  {route.step_free && <span className="px-1.5 py-0.5 rounded bg-emerald-800/60 text-emerald-200 text-[10px]">step-free</span>}
                  {route.low_stimulus && <span className="px-1.5 py-0.5 rounded bg-emerald-800/60 text-emerald-200 text-[10px]">low-stimulus</span>}
                  <span className="ml-auto text-slate-400">≈ {Math.round(route.distance_m)} m</span>
                </div>
                <ol className="space-y-1.5">
                  {route.node_names.map((n, i) => (
                    <li key={route.node_path[i]} className="flex items-center gap-2 text-sm">
                      <span
                        className={`w-5 h-5 shrink-0 rounded-full text-[10px] flex items-center justify-center ${
                          i === route.node_names.length - 1 ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className={i === 0 ? 'text-slate-400' : 'text-slate-200'}>{i === 0 ? `${n} (you)` : n}</span>
                    </li>
                  ))}
                </ol>
                {/* reason mentions raw node ids; show their names instead */}
                <div className="mt-2 text-xs text-slate-500 italic">
                  {route.reason.replace(/\b[a-z]+_[\w-]+\b/g, (id) => nodesById.get(id)?.name ?? id)}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import { useId, useMemo, useRef, useState } from 'react';
import type { VenueNode } from '../lib/api';
import { MapPinIcon, XIcon } from './icons';

type Props = {
  nodes: VenueNode[]; // already sorted in display order
  value: string;
  onChange: (id: string) => void;
};

// Type-to-filter combobox (WAI-ARIA combobox pattern), grouped by node type.
export default function LocationPicker({ nodes, value, onChange }: Props) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const selected = nodes.find((n) => n.id === value);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? nodes.filter((n) => `${n.name} ${n.type} ${n.id}`.toLowerCase().includes(q)) : nodes;
  }, [nodes, query]);

  function pick(n: VenueNode) {
    onChange(n.id);
    setOpen(false);
    setQuery('');
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) return setOpen(true);
      const d = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i + d + matches.length) % Math.max(matches.length, 1));
    } else if (e.key === 'Enter' && open && matches[active]) {
      e.preventDefault();
      pick(matches[active]);
    } else if (e.key === 'Escape') {
      setOpen(false);
      setQuery('');
    }
  }

  return (
    <div className="relative">
      <MapPinIcon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
      <input
        ref={inputRef}
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && matches[active] ? `${listId}-${matches[active].id}` : undefined}
        aria-label="Your location"
        value={open ? query : selected ? selected.name : ''}
        placeholder={open ? 'Search sections, gates, restrooms…' : '(pick location — optional)'}
        onFocus={() => {
          setOpen(true);
          setActive(0);
        }}
        onBlur={() => setOpen(false)}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
        className="w-full bg-slate-900/60 border border-slate-700 rounded-lg pl-9 pr-9 py-2 text-sm focus:outline-none focus:border-emerald-500 placeholder:text-slate-500"
      />
      {selected && !open && (
        <button
          type="button"
          aria-label="Clear location"
          onClick={() => onChange('')}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-slate-500 hover:text-slate-200"
        >
          <XIcon size={14} />
        </button>
      )}
      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-30 mt-1 w-full max-h-72 overflow-auto rounded-lg border border-slate-700 bg-slate-950/95 backdrop-blur shadow-xl py-1"
        >
          {matches.length === 0 && <li className="px-3 py-2 text-sm text-slate-500">No match</li>}
          {matches.map((n, i) => (
            <li key={n.id} role="presentation">
              {(i === 0 || matches[i - 1].type !== n.type) && (
                <div className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-wider text-slate-500">{n.type}</div>
              )}
              <div
                id={`${listId}-${n.id}`}
                role="option"
                aria-selected={n.id === value}
                // mousedown + preventDefault so the input's blur doesn't close the list first
                onMouseDown={(e) => {
                  e.preventDefault();
                  pick(n);
                }}
                onMouseEnter={() => setActive(i)}
                className={`px-3 py-1.5 text-sm cursor-pointer flex items-center justify-between ${
                  i === active ? 'bg-emerald-900/40 text-emerald-100' : 'text-slate-200'
                }`}
              >
                <span>{n.name}</span>
                <span className="text-[10px] text-slate-500">
                  {!n.is_open && 'closed · '}
                  {n.step_free && 'step-free'}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

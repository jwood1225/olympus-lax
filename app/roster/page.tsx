'use client';

import { useState } from 'react';
import Link from 'next/link';
import { players, staff, POSITION_ORDER, GRADE_LABEL } from '@/data/roster';

type SortMode = 'number' | 'position' | 'name';

const gradeColor: Record<number, string> = {
  9:  'text-titans-green-mid',
  10: 'text-blue-500',
  11: 'text-purple-500',
  12: 'text-gray-500',
};

function sortedPlayers(mode: SortMode) {
  const copy = [...players];
  if (mode === 'number') {
    return copy.sort((a, b) => a.number - b.number);
  }
  if (mode === 'position') {
    return copy.sort((a, b) => {
      const ai = POSITION_ORDER.indexOf(a.position);
      const bi = POSITION_ORDER.indexOf(b.position);
      if (ai !== bi) return ai - bi;
      return a.name.localeCompare(b.name);
    });
  }
  return copy.sort((a, b) => a.name.localeCompare(b.name));
}

export default function RosterPage() {
  const [sort, setSort] = useState<SortMode>('number');
  const sorted = sortedPlayers(sort);

  const tabs: { id: SortMode; label: string }[] = [
    { id: 'number',   label: 'By number' },
    { id: 'position', label: 'By position' },
    { id: 'name',     label: 'By name' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-4xl font-black text-titans-green-dark">2026 Roster</h1>
        <p className="mt-1 text-gray-600">
          {players.length} players.{' '}
          <Link href="/basics#positions" className="text-titans-green-mid hover:underline">
            What do the positions mean?
          </Link>
        </p>
      </div>

      {/* Sort tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSort(tab.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              sort === tab.id
                ? 'bg-titans-green-dark text-white border-titans-green-dark'
                : 'bg-white text-gray-600 border-gray-300 hover:border-gray-500'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Player list */}
      <div className="grid sm:grid-cols-2 gap-px bg-gray-200 border border-gray-200 rounded-xl overflow-hidden">
        {sorted.map((player) => (
          <Link
            key={player.number}
            href={`/roster/${player.number}`}
            className="bg-white px-4 py-3 flex items-center gap-4 hover:bg-gray-50 transition-colors group"
          >
            <div className="shrink-0 w-10 h-10 bg-titans-green-dark rounded-full flex items-center justify-center">
              <span className="text-white font-black text-sm leading-none">{player.number}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-gray-900 truncate group-hover:text-titans-green-dark transition-colors">
                {player.name}
              </p>
              <p className="text-sm text-gray-500">
                {player.positionLabel}
                <span className={`ml-2 ${gradeColor[player.grade] ?? 'text-gray-400'}`}>
                  · {GRADE_LABEL[player.grade]}
                </span>
              </p>
            </div>
            <span className="text-gray-300 group-hover:text-titans-green-dark transition-colors shrink-0 text-sm">→</span>
          </Link>
        ))}
      </div>

      {/* Position key */}
      <div className="border border-gray-200 rounded-xl p-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Position key</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2 text-sm text-gray-600">
          <span><strong className="text-gray-800">A</strong> — Attack</span>
          <span><strong className="text-gray-800">M</strong> — Midfield</span>
          <span><strong className="text-gray-800">D</strong> — Defense</span>
          <span><strong className="text-gray-800">G</strong> — Goalie</span>
          <span><strong className="text-gray-800">LSM</strong> — Long-Stick Midfielder</span>
          <span><strong className="text-gray-800">DM</strong> — Defensive Midfield</span>
        </div>
      </div>

      {/* Staff */}
      <div>
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Team Staff</h3>
        <div className="flex flex-wrap gap-3">
          {staff.map((s) => (
            <div key={s.name} className="bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center shrink-0">
                <span className="text-gray-500 font-bold text-xs">
                  {s.name.split(' ').map((n) => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{s.name}</p>
                <p className="text-xs text-gray-500">{s.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

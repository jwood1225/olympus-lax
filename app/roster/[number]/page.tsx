import Link from 'next/link';
import { notFound } from 'next/navigation';
import { players, GRADE_LABEL } from '@/data/roster';

const ABBREV: Record<string, string> = {
  A: 'Attack', M: 'Midfield', D: 'Defense',
  G: 'Goalie', LSM: 'Long-Stick Midfielder', DM: 'Defensive Midfield',
};

function expandPositions(label: string) {
  return label.split(', ').map((p) => ABBREV[p] ?? p).join(' / ');
}

export default async function PlayerPage({
  params,
}: {
  params: Promise<{ number: string }>
}) {
  const { number } = await params;
  const num = parseInt(number, 10);
  const player = players.find((p) => p.number === num);

  if (!player) notFound();

  const sorted = [...players].sort((a, b) => a.number - b.number);
  const idx = sorted.findIndex((p) => p.number === num);
  const prev = idx > 0 ? sorted[idx - 1] : null;
  const next = idx < sorted.length - 1 ? sorted[idx + 1] : null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">

      <Link href="/roster" className="text-titans-green-mid hover:underline text-sm mb-8 block">
        ← Back to roster
      </Link>

      {/* Player card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-8 space-y-6">

        {/* Number + name */}
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-titans-green-dark rounded-full flex items-center justify-center shrink-0">
            <span className="text-white font-black text-3xl leading-none">{player.number}</span>
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900">{player.name}</h1>
            <p className="text-titans-green-mid font-medium mt-0.5">
              #{player.number} · Olympus Titans
            </p>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-gray-100 pt-6">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Position</p>
            <p className="font-semibold text-gray-900">{expandPositions(player.positionLabel)}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Year</p>
            <p className="font-semibold text-gray-900">{GRADE_LABEL[player.grade]}</p>
          </div>
          {player.height && (
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Height</p>
              <p className="font-semibold text-gray-900">{player.height}</p>
            </div>
          )}
          {player.weight && (
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Weight</p>
              <p className="font-semibold text-gray-900">{player.weight}</p>
            </div>
          )}
        </div>

      </div>

      {/* Prev / Next navigation */}
      <div className="mt-6 flex justify-between text-sm">
        {prev ? (
          <Link href={`/roster/${prev.number}`} className="text-titans-green-mid hover:underline">
            ← #{prev.number} {prev.name}
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/roster/${next.number}`} className="text-titans-green-mid hover:underline">
            #{next.number} {next.name} →
          </Link>
        ) : <span />}
      </div>

    </div>
  );
}

import Link from 'next/link';

const featuredRules = [
  {
    num: 1,
    id: 'offsides',
    title: 'Offsides',
    body: 'Each team must always keep 4 players on their defensive half (goalie + 3 D) and 3 on the offensive half.',
    parentNote: 'The ball can move freely, but players have invisible balance rules they have to maintain.',
  },
  {
    num: 2,
    id: 'failure-to-advance',
    title: 'Failure to advance (the "10-second / clearing" rule)',
    body: 'After getting the ball, the clearing team has ~10 seconds to cross midfield and ~20 more to get it into the offensive box.',
    parentNote: "There's no visible clock for this — refs count it silently.",
  },
  {
    num: 3,
    id: 'crease-violation-offensive',
    title: 'Crease violation',
    body: "Offensive players can't step in the crease (the circle around the goal). If they do, any goal is waved off.",
    parentNote: 'Goals often get waved off right after a celebration — this is usually why.',
  },
  {
    num: 4,
    id: null,
    title: 'The three most common penalties',
    body: "If you learn slashing, pushing, and holding, you'll understand most flags thrown in a game.",
    parentNote: 'Lacrosse is intentionally physical, so the line between legal play and a penalty is narrower than it looks.',
  },
  {
    num: 5,
    id: 'illegal-substitution',
    title: 'The substitution box',
    body: 'Subs happen on the fly through a box at midfield. Enter or leave the field anywhere else → penalty or turnover.',
    parentNote: "The sideline looks chaotic during a game, but it's actually tightly regulated.",
  },
];

const otherCalls = [
  { id: 'illegal-body-check', title: 'Illegal body check',            body: "Body checks are legal — but not from behind, above the shoulders, below the waist, or late." },
  { id: 'slashing',           title: 'Slashing',                      body: "Reckless or uncontrolled stick contact with an opponent's body. 1-minute penalty." },
  { id: 'pushing',            title: 'Push',                          body: 'Shoving an opponent off-balance — especially from behind. 30-second penalty or turnover.' },
  { id: 'holding',            title: 'Hold / Holding',                body: 'Using your stick or arms to impede an opponent — wrapping, hooking, grabbing.' },
  { id: 'loose-ball-push',    title: 'Loose-ball push (from behind)',  body: "You can't push a player from behind while they're chasing a loose ball — even lightly." },
  { id: 'possession-vs-loose',title: 'Possession vs. loose ball',     body: 'Contact rules change depending on whether a player has control of the ball or it\'s loose.' },
  { id: 'keep-it-in',         title: 'Stalling, "keep it in," and the late-game rule', body: "Teams can't just hold the ball. Late in a close game the winning team is forced to keep the ball inside the offensive box." },
  { id: 'face-off-violation', title: 'Faceoff violations',            body: 'Tiny technical movements — hand placement, early movement, clamp timing — determine who gets possession.' },
];

const moreToRead = [
  { href: '/basics', label: 'New to the game? Start with Basics', sub: 'The field, the positions, and how a game flows.' },
  { href: '/rules',  label: 'Browse every rule',                   sub: 'The full catalog, grouped by category.' },
  { href: '/roster', label: "This year's roster",                  sub: 'Numbers, names, and positions.' },
];

export default function HomePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-14">

      {/* Hero */}
      <div>
        <h1 className="text-4xl sm:text-5xl font-black text-titans-green-dark leading-tight">
          The confusing rules, explained.
        </h1>
        <p className="mt-3 text-gray-600 text-lg">
          A sideline guide for parents of{' '}
          <span className="text-titans-green-mid font-medium">Olympus Titans</span>{' '}
          boys lacrosse.
        </p>
      </div>

      {/* 5 key rules */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-1">
          The 5 rules that unlock most games
        </h2>
        <p className="text-gray-500 mb-6">
          If you understand just these, you&rsquo;ll follow almost every call.
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          {featuredRules.map((r) => {
            const inner = (
              <div className={`bg-white border rounded-xl p-5 space-y-2 h-full transition-all ${
                r.id
                  ? 'border-gray-200 group-hover:border-titans-green group-hover:shadow-md cursor-pointer'
                  : 'border-gray-200'
              }`}>
                <div className="flex items-start gap-3">
                  <div className="shrink-0 w-7 h-7 bg-titans-green-dark rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs">{r.num}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 leading-snug">{r.title}</h3>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{r.body}</p>
                <p className="text-titans-green-mid text-sm italic">
                  <span className="font-semibold not-italic">Why it trips parents up:</span>{' '}
                  {r.parentNote}
                </p>
                {r.id && (
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 bg-titans-green-pale text-titans-green-dark text-xs font-semibold px-2.5 py-1 rounded-full group-hover:bg-titans-green group-hover:text-white transition-colors">
                      Tap for full explanation →
                    </span>
                  </div>
                )}
              </div>
            );

            return r.id ? (
              <Link key={r.num} href={`/rules/${r.id}`} className="block group">
                {inner}
              </Link>
            ) : (
              <div key={r.num}>{inner}</div>
            );
          })}
        </div>

        {/* Quick links for rule #4 */}
        <div className="mt-3 flex gap-3 text-sm">
          <span className="text-gray-400">Common penalties:</span>
          {(['slashing', 'pushing', 'holding'] as const).map((id) => (
            <Link key={id} href={`/rules/${id}`} className="text-titans-green-mid hover:underline capitalize">
              {id}
            </Link>
          ))}
        </div>
      </section>

      {/* Finder banner */}
      <Link
        href="/finder"
        className="flex items-center justify-between bg-titans-green text-white rounded-xl px-6 py-5 hover:bg-titans-green-dark transition-colors group"
      >
        <div>
          <p className="font-bold text-lg">Something just happened — help me find it</p>
          <p className="text-green-200 text-sm mt-0.5">
            Walk through a few quick questions to identify the call you saw.
          </p>
        </div>
        <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
      </Link>

      {/* Other calls */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-1">
          Other calls parents ask about
        </h2>
        <p className="text-gray-500 mb-6">Smaller pieces of the game that still confuse people.</p>

        <div className="grid sm:grid-cols-2 gap-px bg-gray-200 border border-gray-200 rounded-xl overflow-hidden">
          {otherCalls.map((c) => (
            <Link
              key={c.id}
              href={`/rules/${c.id}`}
              className="bg-white p-4 hover:bg-titans-green-pale transition-colors group flex items-start justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <p className="font-semibold text-titans-green-dark text-sm group-hover:text-titans-green-dark transition-colors">
                  {c.title}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">{c.body}</p>
              </div>
              <span className="text-gray-300 group-hover:text-titans-green-dark transition-colors shrink-0 mt-0.5 text-sm font-bold">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* More to read */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">More to read</h2>
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {moreToRead.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between py-4 group"
            >
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-titans-green-dark transition-colors">
                  {item.label}
                </p>
                <p className="text-gray-500 text-sm">{item.sub}</p>
              </div>
              <span className="text-gray-400 group-hover:text-titans-green-dark group-hover:translate-x-0.5 transition-all">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 pt-6 text-sm text-gray-400 space-y-1">
        <p>Simplified spectator guide. Not an official rulebook.</p>
        <Link href="/roster" className="text-titans-green-mid hover:underline block">
          View the team roster
        </Link>
        <p>Updated for the 2026 season</p>
      </footer>

    </div>
  );
}

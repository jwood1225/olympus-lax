import Link from 'next/link';

type ResultNode = {
  type: 'result';
  heading: string;
  body: string;
  note?: string;
};

type QuestionNode = {
  type: 'question';
  heading: string;
  options: { label: string; nextId: string }[];
};

type Node = ResultNode | QuestionNode;

const steps: Record<string, Node> = {
  root: {
    type: 'question',
    heading: 'What did you just see?',
    options: [
      { label: 'A player went to the penalty box',                        nextId: 'penalty-box' },
      { label: 'A flag is on the ground',                                 nextId: 'flag-down' },
      { label: 'Something happened at the goal',                          nextId: 'goal-event' },
      { label: 'The ball changed teams but nobody went to the box',       nextId: 'turnover' },
      { label: "Play didn't stop when I expected it to",                  nextId: 'play-on' },
      { label: 'The faceoff keeps getting reset',                         nextId: 'faceoff-reset' },
      { label: 'A stick broke or a helmet came off',                      nextId: 'equipment' },
      { label: 'The team is just holding the ball',                       nextId: 'stalling' },
    ],
  },

  'penalty-box': {
    type: 'question',
    heading: 'How long is the player out?',
    options: [
      { label: '1 to 3 minutes',   nextId: 'personal-foul' },
      { label: 'About 30 seconds', nextId: 'technical-foul' },
    ],
  },

  'flag-down': {
    type: 'question',
    heading: 'What happened after the flag?',
    options: [
      { label: 'A player had to go sit in the penalty box',          nextId: 'penalty-box' },
      { label: 'Play restarted quickly — nobody sat out',            nextId: 'technical-foul' },
      { label: 'The fouled team had the ball and kept playing',      nextId: 'play-on' },
    ],
  },

  'goal-event': {
    type: 'question',
    heading: 'What happened at the goal?',
    options: [
      { label: 'A goal was scored but then waved off',                          nextId: 'goal-waved' },
      { label: 'A shot was saved and the ref is making the defense move it',    nextId: 'clearing' },
      { label: 'The goalie got the ball and play stopped',                       nextId: 'goalie-time' },
    ],
  },

  'turnover': {
    type: 'question',
    heading: 'Where was the ball when it changed teams?',
    options: [
      { label: 'Ball (or player with it) went out of bounds',    nextId: 'out-of-bounds' },
      { label: 'An offensive player was in the crease',          nextId: 'crease-off' },
      { label: 'A defensive player stepped in the crease',       nextId: 'crease-def' },
      { label: 'A player touched the ball with their hand',      nextId: 'hand-touch' },
      { label: 'Something at the faceoff',                       nextId: 'faceoff-reset' },
    ],
  },

  'personal-foul': {
    type: 'result',
    heading: 'Personal foul',
    body: "This is one of the more serious calls in lacrosse. The player has to sit out for 1–3 minutes while their team plays short-handed (man-down).\n\nCommon personal fouls: slashing (wild stick contact to the body), cross-checking (shoving with the shaft of the stick), illegal body check (hitting from behind, too high, or after the ball is gone), unnecessary roughness, and unsportsmanlike conduct.",
    note: "Releasable personal fouls (like slashing) end early if the other team scores during the man-up. Non-releasable fouls (like dangerous contact or fighting) run the full time regardless.",
  },

  'technical-foul': {
    type: 'result',
    heading: 'Technical foul',
    body: "Technical fouls are the smaller violations in lacrosse. The penalized player sits for 30 seconds — but if the fouled team already had the ball when the foul happened, they just get possession instead (no time served).\n\nCommon technical fouls: holding, pushing, interference, off-sides, warding off, and illegal substitution.",
    note: "The key thing to watch: if the fouled team had the ball, they keep it and play restarts immediately. If not, the fouling player sits.",
  },

  'goal-waved': {
    type: 'result',
    heading: 'Goal disallowed — probably a crease violation',
    body: "The most common reason a goal gets waved off: an offensive player stepped into or touched the crease (the circle around the goal) while the ball was in play. It doesn't matter if they touched it during the shot or right after — if a foot crosses the line, the goal doesn't count.\n\nThe second most common reason: off-sides. If a team had the wrong number of players on each side of the midfield line when the ball went in, the goal is disallowed.",
  },

  'clearing': {
    type: 'result',
    heading: 'Failure to advance (the clearing rule)',
    body: "After a save or turnover, the team with the ball has to move it forward. The ref may have signaled \"get it in\" — meaning they have about 10 seconds to cross midfield, and about 20 more to get it inside the offensive box.\n\nIf they don't move it forward in time, the ref blows the whistle and awards possession to the other team.",
  },

  'goalie-time': {
    type: 'result',
    heading: 'Goalie time-in-crease',
    body: "A goalie who has the ball cannot just sit in the crease. They have 4 seconds to come out and start the clear. If they stay in too long, the ref whistles and awards the ball to the other team at the edge of the crease.",
  },

  'out-of-bounds': {
    type: 'result',
    heading: 'Out of bounds',
    body: "The ball went out of bounds. The team that did not last touch the ball gets possession. When two players dive for a ball near the sideline, the ref watches carefully to see whose hands — or stick — last made contact before it crossed the line.",
  },

  'crease-off': {
    type: 'result',
    heading: 'Crease violation (offensive)',
    body: "An offensive player stepped into or touched the crease. The ball is awarded to the goalie. If a goal was scored on the same play, it's disallowed — even if it happened before the player entered the crease.",
  },

  'crease-def': {
    type: 'result',
    heading: 'Crease violation (defensive)',
    body: "A defensive player (not the goalie) stepped into their own crease. If this directly prevented a goal, the ref may award an automatic goal to the offense. Otherwise, the offense gets a free position shot.",
  },

  'hand-touch': {
    type: 'result',
    heading: 'Touching the ball with a hand',
    body: "A field player picked up or touched the ball with their bare hand. Only goalies are allowed to use their hands, and only inside the crease. Everyone else must use their stick.",
  },

  'play-on': {
    type: 'result',
    heading: 'Play-on (advantage)',
    body: "A foul happened, but the fouled team still had the ball and was in a good position — so the ref let play continue. You'll see the ref run upfield with one arm raised. If the fouled team loses possession, the whistle blows and the foul is assessed. If they score or maintain their advantage, play continues.",
  },

  'faceoff-reset': {
    type: 'result',
    heading: 'Face-off violation',
    body: "One or both players at the faceoff violated procedure — moving early before the whistle, improper hand or stick placement, or an illegal clamping motion. The ref resets and tries again. Repeated violations can result in the offending player being removed from the faceoff.",
  },

  'equipment': {
    type: 'result',
    heading: 'Illegal or broken equipment',
    body: "When a stick breaks during play or a helmet comes off, play stops immediately. The player with the broken stick must get a replacement before returning. A helmet coming off is a safety stoppage — the player must immediately stop playing and cannot continue without their helmet on.",
  },

  'stalling': {
    type: 'result',
    heading: 'Stalling / Delay of game',
    body: "The team with the ball isn't making a genuine effort to score — just holding possession away from the other team. Refs issue a verbal warning first: \"Get it in\" or \"Keep it in.\" If the team ignores it, the ref calls the foul: 30-second penalty or turnover.\n\nLate in a close game, the winning team is forced to keep the ball inside the offensive box — they can't just run down the clock in open field.",
  },
};

export default async function FinderPage({
  searchParams,
}: {
  searchParams: Promise<{ step?: string }>
}) {
  const { step } = await searchParams;
  const currentId = (step && steps[step]) ? step : 'root';
  const current = steps[currentId];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">

      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
        Help me find what I saw
      </p>

      <h1 className="text-3xl font-black text-titans-green-dark mb-8">
        {current.heading}
      </h1>

      {current.type === 'question' && (
        <>
          <div className="border border-gray-200 rounded-xl divide-y divide-gray-100">
            {current.options.map((opt) => (
              <Link
                key={opt.label}
                href={`/finder?step=${opt.nextId}`}
                className="flex items-center justify-between px-5 py-4 text-gray-800 hover:text-titans-green-dark hover:bg-gray-50 transition-colors font-medium"
              >
                <span>{opt.label}</span>
                <span className="text-gray-400 shrink-0 ml-4">→</span>
              </Link>
            ))}
          </div>

          {currentId !== 'root' && (
            <div className="mt-8">
              <Link href="/finder" className="text-gray-400 hover:text-gray-700 hover:underline text-sm">
                ← Start over
              </Link>
            </div>
          )}
        </>
      )}

      {current.type === 'result' && (
        <div className="space-y-6">
          <div className="border border-gray-200 rounded-xl p-6 space-y-4">
            {current.body.split('\n\n').map((para, i) => (
              <p key={i} className="text-gray-700 leading-relaxed">{para}</p>
            ))}
            {current.note && (
              <p className="text-titans-green-mid italic text-sm border-t border-gray-100 pt-4">
                {current.note}
              </p>
            )}
          </div>

          <Link
            href="/finder"
            className="text-titans-green-mid hover:text-titans-green-dark font-medium text-sm hover:underline"
          >
            ← Start over
          </Link>
        </div>
      )}

    </div>
  );
}

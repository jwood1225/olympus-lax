import Link from 'next/link';

const toc = [
  { id: 'field',       label: 'The field' },
  { id: 'positions',   label: 'The positions' },
  { id: 'flow',        label: 'How a game flows' },
  { id: 'offense',     label: 'Offense and defense' },
  { id: 'scoring',     label: 'Scoring' },
  { id: 'subs',        label: 'Substitutions' },
  { id: 'penalties',   label: 'How penalties work' },
  { id: 'watch',       label: 'What to watch for as a parent' },
];

export default function BasicsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-12">

      {/* Header */}
      <div>
        <h1 className="text-4xl font-black text-titans-green-dark">Lacrosse, for parents</h1>
        <p className="mt-2 text-gray-600 text-lg">A one-read intro to how the game works.</p>
      </div>

      {/* Table of contents */}
      <div className="border border-gray-200 rounded-xl p-5 space-y-2">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">On this page</p>
        {toc.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="block text-titans-green-mid hover:text-titans-green-dark hover:underline text-sm"
          >
            {item.label}
          </a>
        ))}
      </div>

      {/* The field */}
      <section id="field" className="scroll-mt-20 space-y-4">
        <h2 className="text-2xl font-bold text-titans-green-dark">The field</h2>
        <p className="text-gray-700 leading-relaxed">
          A boys lacrosse field is 110 yards long and 60 yards wide — a little shorter and narrower
          than a football field, with goals set 15 yards in from each end line.
        </p>
        <p className="text-gray-700">Key markings to know:</p>
        <ul className="space-y-3 text-gray-700">
          <li>
            <strong>The crease</strong> is the circle around each goal. Offensive players are not
            allowed to step inside it. The goalie lives there; defenders can pass through, but they
            can&rsquo;t use it as a hiding spot to block shots.
          </li>
          <li>
            <strong>The midline</strong> splits the field in half and is used to enforce the offsides
            rule: each team must keep a minimum number of players on each half of the field.
          </li>
          <li>
            <strong>The restraining lines</strong> are 20 yards up from each end line. They bound the
            offensive and defensive zones for certain situations, including faceoffs.
          </li>
          <li>
            <strong>The box</strong> at midfield is the substitution area — players run in and out of
            the game through here on the fly.
          </li>
        </ul>
      </section>

      {/* Positions */}
      <section id="positions" className="scroll-mt-20 space-y-4">
        <h2 className="text-2xl font-bold text-titans-green-dark">The positions</h2>
        <p className="text-gray-700">Each team has ten players on the field:</p>
        <ul className="space-y-3 text-gray-700">
          <li>
            <strong>Attack (3)</strong> — stay on the offensive end. Their job is to score and create
            scoring chances. They carry short sticks.
          </li>
          <li>
            <strong>Midfielders / &ldquo;middies&rdquo; (3)</strong> — run the whole field. They play
            offense and defense and take faceoffs. Short sticks, usually, but one middie can carry a
            long pole (&ldquo;LSM&rdquo; — long-stick midfielder).
          </li>
          <li>
            <strong>Defense (3)</strong> — stay on the defensive end. They carry long poles (up to 72
            inches) to make it harder for attackers to get around them.
          </li>
          <li>
            <strong>Goalie (1)</strong> — lives in and around the crease. Carries a stick with a much
            wider head.
          </li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Because of the offsides rule, the 3 attackers stay on one half and the 3 defenders stay on
          the other. Only the middies cross the midline freely.{' '}
          <Link href="/rules" className="text-titans-green-mid hover:underline">
            More on offsides →
          </Link>
        </p>
      </section>

      {/* How a game flows */}
      <section id="flow" className="scroll-mt-20 space-y-4">
        <h2 className="text-2xl font-bold text-titans-green-dark">How a game flows</h2>
        <p className="text-gray-700 leading-relaxed">
          High school boys lacrosse games are <strong>four 12-minute quarters</strong>. The clock
          stops on whistles in the last two minutes of the game (and on some other dead-ball
          situations).
        </p>
        <p className="text-gray-700 leading-relaxed">
          A <strong>faceoff</strong> restarts play. There&rsquo;s one at the start of each quarter
          and after every goal. Two players crouch over the ball at midfield, and a whistle releases
          them to fight for possession. Wing midfielders stand 20 yards away and can run in as soon
          as the whistle blows.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Between faceoffs, play is continuous — a lot like hockey. There&rsquo;s no
          &ldquo;offensive set&rdquo; that stops after a possession; teams run, pass, shoot, clear,
          and transition in real time.
        </p>
      </section>

      {/* Offense and defense */}
      <section id="offense" className="scroll-mt-20 space-y-4">
        <h2 className="text-2xl font-bold text-titans-green-dark">Offense and defense</h2>
        <p className="text-gray-700 leading-relaxed">
          When a team wins possession, they try to <strong>clear</strong> the ball — move it from
          their defensive end up past the midline. The other team tries to <strong>ride</strong> —
          pressure the ball-carrier in the defensive end and force a turnover.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Once the ball is in the offensive end, you&rsquo;ll see a <strong>settled offense</strong>:
          the attackers and middies pass around the outside of the defense looking for a shot or a
          chance to dodge past a defender. Defenders try to stay between their man and the goal,
          often using checks (controlled stick hits) to disrupt passes and dodges.
        </p>
        <p className="text-gray-700 leading-relaxed">
          A <strong>fast break</strong> is when the offense gets the ball up the field before the
          defense can set — usually a 4-on-3 advantage that leads to a quick shot.
        </p>
      </section>

      {/* Scoring */}
      <section id="scoring" className="scroll-mt-20 space-y-4">
        <h2 className="text-2xl font-bold text-titans-green-dark">Scoring</h2>
        <p className="text-gray-700 leading-relaxed">
          A goal is scored when the entire ball crosses the goal line. Shots come from outside the
          crease — remember,{' '}
          <Link href="/rules" className="text-titans-green-mid hover:underline">
            an offensive player cannot step in the crease
          </Link>{' '}
          — so most goals come from jump shots, side-armed rips, or quick-stick finishes on a pass.
        </p>
        <p className="text-gray-700 leading-relaxed">
          After a goal, there&rsquo;s a faceoff at midfield. A common fan moment to watch: if a
          team scores and was already in a man-up penalty situation, the releasable penalty ends and
          play resumes even.
        </p>
      </section>

      {/* Substitutions */}
      <section id="subs" className="scroll-mt-20 space-y-4">
        <h2 className="text-2xl font-bold text-titans-green-dark">Substitutions</h2>
        <p className="text-gray-700 leading-relaxed">
          Subs happen <strong>on the fly</strong> through the substitution box at the midline.
          There&rsquo;s no stoppage — a player runs off the field into the box and a fresh player
          runs on. You&rsquo;ll often see defense-to-offense and offense-to-defense swaps
          immediately after a turnover.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Fouls and goals also allow subs, so teams often run fresh legs on after a whistle.
        </p>
      </section>

      {/* How penalties work */}
      <section id="penalties" className="scroll-mt-20 space-y-4">
        <h2 className="text-2xl font-bold text-titans-green-dark">How penalties work</h2>
        <p className="text-gray-700 leading-relaxed">
          When a foul is called, the offending player typically serves time in the{' '}
          <strong>penalty box</strong> on the sideline. The penalized team plays{' '}
          <strong>a man down</strong> until the penalty expires or, for releasable penalties, until
          the opposing team scores.
        </p>
        <p className="text-gray-700">Penalties come in two main families:</p>
        <ul className="space-y-3 text-gray-700">
          <li>
            <strong>Personal fouls</strong> — the serious ones. 1 to 3 minutes. Examples:{' '}
            <Link href="/rules" className="text-titans-green-mid hover:underline">slashing</Link>,{' '}
            <Link href="/rules" className="text-titans-green-mid hover:underline">cross-check</Link>,{' '}
            <Link href="/rules" className="text-titans-green-mid hover:underline">illegal body check</Link>.
          </li>
          <li>
            <strong>Technical fouls</strong> — smaller violations. 30 seconds if the fouled team
            didn&rsquo;t have the ball, or just a turnover if they did. Examples:{' '}
            <Link href="/rules" className="text-titans-green-mid hover:underline">push</Link>,{' '}
            <Link href="/rules" className="text-titans-green-mid hover:underline">hold</Link>,{' '}
            <Link href="/rules" className="text-titans-green-mid hover:underline">interference</Link>,{' '}
            <Link href="/rules" className="text-titans-green-mid hover:underline">offsides</Link>.
          </li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          When the offense plays with the advantage, that&rsquo;s called <strong>man-up</strong>{' '}
          (or &ldquo;extra man&rdquo; — EMO). The defense playing short is{' '}
          <strong>man-down</strong>.
        </p>
      </section>

      {/* What to watch for as a parent */}
      <section id="watch" className="scroll-mt-20 space-y-4">
        <h2 className="text-2xl font-bold text-titans-green-dark">What to watch for as a parent</h2>
        <p className="text-gray-700">A few tips for following the game:</p>
        <ul className="space-y-3 text-gray-700">
          <li>
            <strong>Watch the ball, but also the field balance.</strong> The midline is where the
            game is won or lost — pay attention to which team is getting fresh middies on and getting
            numbers to the ball.
          </li>
          <li>
            <strong>Listen for the whistle.</strong> A single quick whistle usually means a dead
            ball (out of bounds, goal, faceoff reset). A long blown-dead whistle after a flag means
            a penalty has been assessed.
          </li>
          <li>
            <strong>The ref&rsquo;s signals tell you everything.</strong> That&rsquo;s what this
            whole app is about — if you see one you don&rsquo;t recognize,{' '}
            <Link href="/finder" className="text-titans-green-mid hover:underline">open the finder</Link>.
          </li>
          <li>
            <strong>Cheer the effort, not just the goals.</strong> Ground balls, clears, and
            defensive stops decide most games more than highlight-reel goals do.
          </li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 pt-6 text-sm text-gray-400">
        <p>Simplified spectator guide. Not an official rulebook.</p>
      </footer>

    </div>
  );
}
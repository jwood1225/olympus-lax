import Link from 'next/link';
import { notFound } from 'next/navigation';
import { rules, categoryMeta } from '@/data/rules';

export default async function RulePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const rule = rules.find((r) => r.id === id);

  if (!rule) notFound();

  const catRules = rules.filter((r) => r.category === rule.category);
  const idx = catRules.findIndex((r) => r.id === id);
  const prev = idx > 0 ? catRules[idx - 1] : null;
  const next = idx < catRules.length - 1 ? catRules[idx + 1] : null;

  const relatedRules = rule.relatedRuleIds
    ?.map((rid) => rules.find((r) => r.id === rid))
    .filter(Boolean) ?? [];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">

      <Link href="/rules" className="text-titans-green-mid hover:underline text-sm mb-8 block">
        ← All rules
      </Link>

      {/* Category + penalty */}
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
        {categoryMeta[rule.category].label}
      </p>
      <h1 className="text-4xl font-black text-titans-green-dark mb-3">{rule.name}</h1>
      <span className="inline-block bg-titans-green-pale text-titans-green-dark text-sm font-semibold px-3 py-1 rounded-full mb-8">
        {rule.penaltyTime}
      </span>

      <div className="space-y-5">

        {/* What you see */}
        {rule.whatYouSee && (
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">What you see</p>
            <p className="text-gray-700 leading-relaxed">{rule.whatYouSee}</p>
          </div>
        )}

        {/* What it means */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">What it means</p>
          <p className="text-gray-700 leading-relaxed">{rule.description}</p>
        </div>

        {/* What happens next */}
        {rule.whatHappensNext && (
          <div className="bg-titans-green-pale rounded-xl p-5">
            <p className="text-xs font-semibold text-titans-green-mid uppercase tracking-widest mb-2">What happens next</p>
            <p className="text-titans-green-dark leading-relaxed">{rule.whatHappensNext}</p>
          </div>
        )}

        {/* Why it trips parents up */}
        {rule.parentNote && (
          <div className="border-l-4 border-titans-green pl-5 py-1">
            <p className="text-xs font-semibold text-titans-green-mid uppercase tracking-wide mb-1">
              Why it trips parents up
            </p>
            <p className="text-gray-700 leading-relaxed">{rule.parentNote}</p>
          </div>
        )}

        {/* Youth note */}
        {rule.youthNote && (
          <div className="bg-gray-50 border border-gray-200 rounded-xl px-5 py-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Youth note</p>
            <p className="text-gray-700 text-sm leading-relaxed">{rule.youthNote}</p>
          </div>
        )}

        {/* Related rules */}
        {relatedRules.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">See also</p>
            <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
              {relatedRules.map((r) => (
                <Link
                  key={r!.id}
                  href={`/rules/${r!.id}`}
                  className="flex items-center justify-between px-5 py-3 bg-white hover:bg-gray-50 transition-colors group"
                >
                  <div>
                    <p className="font-semibold text-gray-900 group-hover:text-titans-green-dark transition-colors text-sm">
                      {r!.name}
                    </p>
                    {r!.whatYouSee && (
                      <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">{r!.whatYouSee}</p>
                    )}
                  </div>
                  <span className="text-gray-400 group-hover:text-titans-green-dark transition-colors ml-4 shrink-0">→</span>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Prev / Next in same category */}
      {(prev || next) && (
        <div className="mt-10 flex justify-between text-sm border-t border-gray-200 pt-6">
          {prev ? (
            <Link href={`/rules/${prev.id}`} className="text-titans-green-mid hover:underline">
              ← {prev.name}
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/rules/${next.id}`} className="text-titans-green-mid hover:underline">
              {next.name} →
            </Link>
          ) : <span />}
        </div>
      )}

    </div>
  );
}

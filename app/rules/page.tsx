'use client';

import { useState } from 'react';
import Link from 'next/link';
import { rules, categoryMeta, CATEGORY_ORDER } from '@/data/rules';
import type { Category } from '@/data/rules';

function RuleRow({ rule }: { rule: (typeof rules)[number] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-4 flex items-center justify-between gap-4 group"
      >
        <div>
          <span className="font-semibold text-titans-green-dark group-hover:text-titans-green transition-colors">
            {rule.name}
          </span>
          {!open && rule.description && (
            <p className="text-gray-500 text-sm mt-0.5 line-clamp-1">{rule.description}</p>
          )}
        </div>
        <span className="text-gray-400 shrink-0 text-sm">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="pb-5 space-y-2.5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
            {rule.penaltyTime}
          </p>
          <p className="text-gray-700 text-sm leading-relaxed">{rule.description}</p>
          {rule.parentNote && (
            <p className="text-titans-green-mid text-sm italic">
              <span className="font-semibold not-italic">Why it trips parents up:</span>{' '}
              {rule.parentNote}
            </p>
          )}
          {rule.youthNote && (
            <p className="text-sm bg-titans-green-pale text-titans-green-dark rounded-lg px-3 py-2">
              <span className="font-semibold">Youth note:</span> {rule.youthNote}
            </p>
          )}
          <Link
            href={`/rules/${rule.id}`}
            className="inline-block text-xs text-titans-green-mid hover:underline pt-1"
          >
            Full details →
          </Link>
        </div>
      )}
    </div>
  );
}

export default function AllRulesPage() {
  const scrollTo = (cat: Category) => {
    document.getElementById(`cat-${cat}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const byCategory = CATEGORY_ORDER.reduce<Record<Category, typeof rules>>((acc, cat) => {
    acc[cat] = rules.filter((r) => r.category === cat);
    return acc;
  }, {} as Record<Category, typeof rules>);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-12">

      {/* Header */}
      <div>
        <h1 className="text-4xl font-black text-titans-green-dark">All rules</h1>
        <p className="mt-2 text-gray-600">
          Every rule, grouped by category.{' '}
          <Link href="/" className="text-titans-green-mid hover:underline">
            Start with the confusing-rule cards
          </Link>{' '}
          if you don&rsquo;t know where to look.
        </p>
      </div>

      {/* Category nav */}
      <div className="border border-gray-200 rounded-xl p-4">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              onClick={() => scrollTo(cat)}
              className="text-titans-green-mid hover:text-titans-green-dark text-sm hover:underline"
            >
              {categoryMeta[cat].label}
            </button>
          ))}
        </div>
      </div>

      {/* Category sections */}
      {CATEGORY_ORDER.map((cat) => (
        <section key={cat} id={`cat-${cat}`} className="scroll-mt-20">
          <h2 className="text-2xl font-bold text-titans-green-dark">{categoryMeta[cat].label}</h2>
          <p className="text-gray-500 text-sm mt-1 mb-4">{categoryMeta[cat].subtitle}</p>

          <div className="border border-gray-200 rounded-xl px-5 divide-y divide-gray-100">
            {byCategory[cat].length > 0 ? (
              byCategory[cat].map((rule) => <RuleRow key={rule.id} rule={rule} />)
            ) : (
              <p className="py-4 text-gray-400 text-sm">No rules in this category yet.</p>
            )}
          </div>
        </section>
      ))}

    </div>
  );
}
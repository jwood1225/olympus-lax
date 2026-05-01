'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/roster', label: 'Roster' },
  { href: '/finder', label: 'Finder' },
  { href: '/basics', label: 'Basics' },
  { href: '/rules', label: 'All Rules' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-titans-green-dark rounded-full flex items-center justify-center shrink-0">
            <span className="text-white font-black text-xs leading-none">T</span>
          </div>
          <span className="font-bold text-titans-green-dark text-base">Olympus Titans</span>
        </Link>

        <nav className="flex items-center gap-0.5">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                pathname === href
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}


"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { icon: "▦", label: "Overview", href: "/" },
  { icon: "◎", label: "Player Analytics", href: "/players" },
  { icon: "⇄", label: "Player Comparison", href: "/compare" },
];

const comingSoonItems = [
  { icon: "⌖", label: "Shot Charts" },
  { icon: "◇", label: "Player Similarity" },
  { icon: "⌁", label: "Predictions" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = (
    <nav className="flex-1 px-4 py-6">
      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Workspace
      </p>

      <div className="space-y-1">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
                isActive
                  ? "bg-blue-500/15 font-medium text-blue-400"
                  : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </div>

      <p className="mb-3 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Analytics Tools
      </p>

      <div className="space-y-1">
        {comingSoonItems.map((item) => (
          <div
            key={item.label}
            className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-600"
            title="Coming soon"
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
            <span className="ml-auto text-[10px] uppercase tracking-wide">
              Soon
            </span>
          </div>
        ))}
      </div>
    </nav>
  );

  return (
    <>
      {/* Mobile navigation */}
      <div className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#0d1627] md:hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <h1 className="text-base font-bold text-white">
              NBA Front Office
            </h1>
            <p className="mt-1 text-[10px] tracking-wide text-blue-400">
              INTELLIGENCE PLATFORM
            </p>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/10 px-3 py-2 text-sm text-white hover:bg-white/5"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕ Close" : "☰ Menu"}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/[0.07]">
            {navigation}
          </div>
        )}
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-white/[0.07] bg-[#0d1627] md:flex">
        <div className="border-b border-white/[0.07] px-6 py-6">
          <h1 className="text-lg font-bold tracking-tight text-white">
            NBA Front Office
          </h1>
          <p className="mt-1 text-xs tracking-wide text-blue-400">
            INTELLIGENCE PLATFORM
          </p>
        </div>

        {navigation}

        <div className="border-t border-white/[0.07] px-6 py-4">
          <p className="text-xs text-slate-500">
            NBA Front Office Intelligence
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Analytics Workspace
          </p>
        </div>
      </aside>
    </>
  );
}

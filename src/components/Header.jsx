export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          Swipe
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-6">
          <a
            href="#groups"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-emerald-800 underline decoration-emerald-700 decoration-2 underline-offset-8 whitespace-nowrap shrink-0"
          >
            All Groups
          </a>
        </nav>

        <div className="hidden sm:block text-sm text-slate-600 whitespace-nowrap shrink-0">
          Ghanaian Savings Circles
        </div>
      </div>
    </header>
  );
}

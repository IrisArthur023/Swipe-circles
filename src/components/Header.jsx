import { Link, NavLink } from 'react-router-dom';

function getNavLinkClass({ isActive }) {
  const base =
    'inline-flex min-h-[44px] items-center text-sm whitespace-nowrap shrink-0 transition-colors duration-150';
  if (isActive) {
    return `${base} font-semibold text-emerald-800 underline decoration-emerald-700 decoration-2 underline-offset-8`;
  }
  return `${base} font-medium text-slate-600 hover:text-slate-900`;
}

export default function Header({ onResetSampleData }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          Swipe
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-6">
          <NavLink to="/" end className={getNavLinkClass}>
            Home
          </NavLink>
          <NavLink to="/groups" className={getNavLinkClass}>
            Groups
          </NavLink>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onResetSampleData}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900"
          >
            Reset to sample data
          </button>
        </div>
      </div>
    </header>
  );
}

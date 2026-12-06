import { Link } from 'react-router-dom';
import { formatCedis } from '../utils/currency.js';

export default function HomePage({ groups }) {
  const totalCircles = groups.length;
  const totalMembers = groups.reduce((sum, group) => sum + group.members.length, 0);
  const totalCollected = groups.reduce(
    (sum, group) =>
      sum +
      group.members.filter((member) => member.paid).length *
        group.contributionAmount,
    0
  );
  const totalDue = groups.reduce(
    (sum, group) =>
      sum +
      group.members.filter((member) => !member.paid).length *
        group.contributionAmount,
    0
  );

  return (
    <div className="space-y-10">
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-emerald-800">
            Community Susu Ledger
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
            Track every cedi in your savings circle with clarity.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Swipe helps Ghanaian susu groups record regular contributions, monitor who has paid for the current pot, and manage members across every payout cycle.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/groups"
              className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900"
            >
              View all groups
            </Link>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-slate-100 pt-8 lg:grid-cols-4">
          <div>
            <dt className="text-xs font-medium text-slate-500">Active circles</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {totalCircles}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Total members</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {totalMembers}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Total collected</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-emerald-800 tabular-nums">
              {formatCedis(totalCollected)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Still due</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {formatCedis(totalDue)}
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="circles-overview-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="circles-overview-heading"
            className="text-lg font-semibold tracking-tight text-slate-900"
          >
            Your savings circles
          </h2>
          <Link
            to="/groups"
            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-emerald-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Manage all circles
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {groups.map((group) => {
            const paidCount = group.members.filter((m) => m.paid).length;
            const totalMembersCount = group.members.length;
            const collected = paidCount * group.contributionAmount;

            return (
              <Link
                key={group.id}
                to={`/groups/${group.id}`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-emerald-300"
              >
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {group.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    <span className="font-mono font-medium text-slate-900 tabular-nums">
                      {formatCedis(group.contributionAmount)}
                    </span>{' '}
                    · {group.frequency}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                  <span className="text-slate-600 tabular-nums">
                    {paidCount} of {totalMembersCount} paid
                  </span>
                  <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                    {formatCedis(collected)}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

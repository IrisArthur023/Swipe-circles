import { Link, useParams } from 'react-router-dom';
import GroupCard from '../components/GroupCard.jsx';
import RecordContributionForm from '../components/RecordContributionForm.jsx';
import { formatCedis } from '../utils/currency.js';

export default function GroupDetailPage({
  groups,
  onTogglePaid,
  onAddMember,
  onRemoveMember,
  onRecordContribution,
}) {
  const { id } = useParams();
  const group = groups.find((item) => item.id === id);

  if (!group) {
    return (
      <section className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          Savings group not found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          We could not find a susu circle matching &ldquo;{id}&rdquo;. It may have been removed or the link may be incorrect.
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            to="/groups"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900"
          >
            Back to all groups
          </Link>
        </div>
      </section>
    );
  }

  const totalMembers = group.members.length;
  const paidCount = group.members.filter((member) => member.paid).length;
  const pendingCount = totalMembers - paidCount;
  const targetPot = totalMembers * group.contributionAmount;
  const totalCollected = paidCount * group.contributionAmount;
  const totalDue = pendingCount * group.contributionAmount;
  const contributions = group.contributions ?? [];

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-600">
        <Link
          to="/groups"
          className="inline-flex min-h-[44px] items-center font-medium text-emerald-800 hover:underline underline-offset-4"
        >
          Groups
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-900">{group.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <GroupCard
            group={group}
            onTogglePaid={onTogglePaid}
            onAddMember={onAddMember}
            onRemoveMember={onRemoveMember}
            showDetailLink={false}
          />

          <section
            aria-labelledby="recorded-contributions-heading"
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2
              id="recorded-contributions-heading"
              className="text-base font-semibold tracking-tight text-slate-900"
            >
              Recorded contributions
            </h2>
            {contributions.length === 0 ? (
              <p className="mt-2 text-sm text-slate-600">
                No individual contribution logs recorded yet. Use the Record contribution form to log a payment.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-slate-100">
                {contributions.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex min-h-[44px] items-center justify-between gap-4 py-2.5 text-sm"
                  >
                    <div>
                      <span className="font-medium text-slate-900">
                        {entry.memberName}
                      </span>
                      <span className="ml-2 text-xs text-slate-500 tabular-nums">
                        {entry.date}
                      </span>
                    </div>
                    <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                      {formatCedis(entry.amount)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <RecordContributionForm
            group={group}
            onRecordContribution={onRecordContribution}
          />

          <aside className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-semibold tracking-tight text-slate-900">
              Cycle summary
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Calculated live from current member payment statuses.
            </p>

            <dl className="mt-5 divide-y divide-slate-100 text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Contribution per member</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                  {formatCedis(group.contributionAmount)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Payout cadence</dt>
                <dd className="font-medium text-slate-900">{group.frequency}</dd>
              </div>
              {group.startDate && (
                <div className="flex items-center justify-between py-3">
                  <dt className="text-slate-600">Start date</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {group.startDate}
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Paid members</dt>
                <dd className="font-mono font-medium text-emerald-800 tabular-nums">
                  {paidCount}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Pending members</dt>
                <dd className="font-mono font-medium text-amber-800 tabular-nums">
                  {pendingCount}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Collected so far</dt>
                <dd className="font-mono font-semibold text-emerald-800 tabular-nums">
                  {formatCedis(totalCollected)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Remaining due</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                  {formatCedis(totalDue)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="font-medium text-slate-900">Full cycle pot target</dt>
                <dd className="font-mono font-bold text-slate-900 tabular-nums">
                  {formatCedis(targetPot)}
                </dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <Link
                to="/groups"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-emerald-800 hover:underline underline-offset-4"
              >
                Back to all groups
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

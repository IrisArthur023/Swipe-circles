import { useState } from 'react';
import { Link } from 'react-router-dom';
import MemberRow from './MemberRow.jsx';
import { formatCedis } from '../utils/currency.js';

export default function GroupCard({
  group,
  onTogglePaid,
  onAddMember,
  onRemoveMember,
  showDetailLink = true,
}) {
  const [newMemberName, setNewMemberName] = useState('');
  const [inputError, setInputError] = useState('');

  // Derive progress and cedi totals directly from current state on render.
  const totalMembers = group.members.length;
  const paidCount = group.members.filter((member) => member.paid).length;
  const totalCollected = paidCount * group.contributionAmount;
  const totalDue = (totalMembers - paidCount) * group.contributionAmount;
  const progressPercent =
    totalMembers === 0 ? 0 : Math.round((paidCount / totalMembers) * 100);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = newMemberName.trim();
    if (!trimmedName) {
      setInputError('Enter a member name before adding.');
      return;
    }

    onAddMember(group.id, trimmedName);
    setNewMemberName('');
    setInputError('');
  }

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
      <div className="border-b border-slate-100 pb-4">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            {showDetailLink ? (
              <Link
                to={`/groups/${group.id}`}
                className="hover:text-emerald-800 hover:underline decoration-emerald-700 underline-offset-4"
              >
                {group.name}
              </Link>
            ) : (
              group.name
            )}
          </h2>

          {showDetailLink && (
            <Link
              to={`/groups/${group.id}`}
              className="inline-flex min-h-[44px] items-center text-xs font-semibold text-emerald-800 hover:text-emerald-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Open circle
            </Link>
          )}
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-600">
          <span className="font-mono font-medium text-slate-900 tabular-nums">
            {formatCedis(group.contributionAmount)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{group.frequency}</span>
          {group.startDate && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Starts {group.startDate}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {totalMembers} {totalMembers === 1 ? 'member' : 'members'}
          </span>
        </div>
      </div>

      <div className="border-b border-slate-100 py-4">
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="font-medium text-slate-700 tabular-nums">
            {paidCount} of {totalMembers} {totalMembers === 1 ? 'member' : 'members'} paid
          </span>
          <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
            {progressPercent}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-label={`${group.name} payment progress`}
          aria-valuenow={paidCount}
          aria-valuemin={0}
          aria-valuemax={totalMembers}
          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100"
        >
          <div
            className="h-full rounded-full bg-emerald-700 transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-4 pt-1">
          <div>
            <dt className="text-xs font-medium text-slate-500">Collected</dt>
            <dd className="mt-0.5 font-mono text-sm font-semibold text-emerald-800 tabular-nums">
              {formatCedis(totalCollected)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Still due</dt>
            <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
              {formatCedis(totalDue)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 flex-1">
        <h3 className="text-xs font-semibold tracking-wide text-slate-500">
          Members
        </h3>
        {totalMembers === 0 ? (
          <p className="mt-3 text-sm text-slate-600">
            No members in this group yet. Add a member below to start tracking contributions.
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-slate-100">
            {group.members.map((member) => (
              <MemberRow
                key={member.id}
                member={member}
                onTogglePaid={() => onTogglePaid(group.id, member.id)}
                onRemoveMember={() => onRemoveMember(group.id, member.id)}
              />
            ))}
          </ul>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-5 border-t border-slate-100 pt-4" noValidate>
        <label htmlFor={`add-member-${group.id}`} className="sr-only">
          Add member to {group.name}
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id={`add-member-${group.id}`}
            type="text"
            value={newMemberName}
            onChange={(event) => {
              setNewMemberName(event.target.value);
              if (inputError) setInputError('');
            }}
            placeholder="New member name"
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900"
          >
            Add member
          </button>
        </div>
        {inputError && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
            {inputError}
          </p>
        )}
      </form>
    </article>
  );
}

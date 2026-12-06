import { useGroups } from '../context/GroupsContext.jsx';

export default function MemberRow({ groupId, member }) {
  const { togglePaid, removeMember } = useGroups();
  const isPaid = member.paid;

  return (
    <li className="flex min-h-[52px] flex-wrap items-center justify-between gap-3 py-2.5">
      <span className="text-sm font-medium text-slate-800">{member.name}</span>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => togglePaid(groupId, member.id)}
          aria-pressed={isPaid}
          aria-label={
            isPaid
              ? `Mark ${member.name} as pending`
              : `Mark ${member.name} as paid`
          }
          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 py-2 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 ${
            isPaid
              ? 'border-emerald-200 bg-emerald-50 font-semibold text-emerald-800 hover:bg-emerald-100'
              : 'border-amber-200 bg-amber-50 font-medium text-amber-900 hover:bg-amber-100'
          }`}
        >
          {isPaid ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4 text-emerald-700"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="h-4 w-4 text-amber-700"
            >
              <circle cx="10" cy="10" r="7.25" strokeDasharray="3 2" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6.5v3.75l2.25 1.5" />
            </svg>
          )}
          <span>{isPaid ? 'Paid' : 'Pending'}</span>
        </button>

        <button
          type="button"
          onClick={() => removeMember(groupId, member.id)}
          aria-label={`Remove ${member.name}`}
          title={`Remove ${member.name}`}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-transparent text-slate-500 transition-colors duration-150 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="h-4 w-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.5 6.5l7 7m0-7l-7 7"
            />
          </svg>
        </button>
      </div>
    </li>
  );
}

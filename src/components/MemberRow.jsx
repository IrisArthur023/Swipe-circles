export default function MemberRow({ member }) {
  const isPaid = member.paid;

  return (
    <li className="flex min-h-[44px] items-center justify-between gap-4 py-2.5">
      <span className="text-sm font-medium text-slate-800">{member.name}</span>

      <span
        className={`inline-flex items-center gap-1.5 text-sm whitespace-nowrap shrink-0 ${
          isPaid ? 'font-semibold text-emerald-800' : 'font-medium text-amber-800'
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
      </span>
    </li>
  );
}

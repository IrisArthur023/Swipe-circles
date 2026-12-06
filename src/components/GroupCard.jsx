import MemberRow from './MemberRow.jsx';

function formatCedis(amount) {
  return `GH₵ ${amount.toLocaleString('en-GH')}`;
}

export default function GroupCard({ group }) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="text-lg font-semibold tracking-tight text-slate-900">
          {group.name}
        </h2>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-slate-600">
          <span className="font-mono font-medium text-slate-900 tabular-nums">
            {formatCedis(group.contributionAmount)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{group.frequency}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {group.members.length} {group.members.length === 1 ? 'member' : 'members'}
          </span>
        </div>
      </div>

      <div className="mt-4 flex-1">
        <h3 className="text-xs font-semibold tracking-wide text-slate-500">
          Members
        </h3>
        {group.members.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">
            No members in this group yet.
          </p>
        ) : (
          <ul className="mt-2 divide-y divide-slate-100">
            {group.members.map((member) => (
              <MemberRow key={member.id} member={member} />
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

import GroupCard from './GroupCard.jsx';

export default function GroupList({
  groups,
  onTogglePaid,
  onAddMember,
  onRemoveMember,
  onResetSampleData,
}) {
  if (!groups || groups.length === 0) {
    return (
      <section
        aria-label="Susu groups"
        className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center"
      >
        <h2 className="text-base font-semibold text-slate-900">
          No susu groups found
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          There are currently no savings groups to display. Reset to sample data to restore the starter circles.
        </p>
        {onResetSampleData && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={onResetSampleData}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900"
            >
              Reset to sample data
            </button>
          </div>
        )}
      </section>
    );
  }

  return (
    <section
      id="groups"
      aria-label="Susu groups"
      className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
    >
      {groups.map((group) => (
        <GroupCard
          key={group.id}
          group={group}
          onTogglePaid={onTogglePaid}
          onAddMember={onAddMember}
          onRemoveMember={onRemoveMember}
        />
      ))}
    </section>
  );
}

import GroupCard from './GroupCard.jsx';

export default function GroupList({ groups }) {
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
          There are currently no savings groups to display. Add a circle to begin tracking contributions.
        </p>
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
        <GroupCard key={group.id} group={group} />
      ))}
    </section>
  );
}

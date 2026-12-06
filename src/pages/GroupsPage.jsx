import GroupList from '../components/GroupList.jsx';

export default function GroupsPage({
  groups,
  onTogglePaid,
  onAddMember,
  onRemoveMember,
}) {
  return (
    <div>
      <div className="mb-8 max-w-2xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
          All Swipe Groups
        </h1>
        <p className="mt-2 text-base leading-relaxed text-slate-600">
          Mark member contributions as paid or pending, add new participants, or open an individual circle to inspect its round totals.
        </p>
      </div>

      <GroupList
        groups={groups}
        onTogglePaid={onTogglePaid}
        onAddMember={onAddMember}
        onRemoveMember={onRemoveMember}
      />
    </div>
  );
}

import { useGroups } from '../context/GroupsContext.jsx';
import CreateGroupForm from '../components/CreateGroupForm.jsx';
import GroupList from '../components/GroupList.jsx';

export default function GroupsPage() {
  const { groups, clearDemoData } = useGroups();

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            All Swipe Groups
          </h1>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Create a new savings circle, mark member contributions as paid or pending, or open a circle to record payments.
          </p>
        </div>

        {groups.length > 0 && (
          <button
            type="button"
            onClick={clearDemoData}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-rose-200 bg-white px-4 py-2 text-sm font-medium text-rose-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-rose-50"
          >
            Clear demo data
          </button>
        )}
      </div>

      <CreateGroupForm />

      <GroupList />
    </div>
  );
}

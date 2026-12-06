import Header from './components/Header.jsx';
import GroupList from './components/GroupList.jsx';
import { groups } from './data/groups.js';

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-[#f8f9fa] text-slate-900">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-8 max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Active Swipe Circles
          </h1>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Track regular member contributions in cedis (GH₵) and review who has paid for the current collection round.
          </p>
        </div>

        <GroupList groups={groups} />
      </main>
    </div>
  );
}

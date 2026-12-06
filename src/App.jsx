import { Route, Routes } from 'react-router-dom';
import { GroupsProvider, useGroups } from './context/GroupsContext.jsx';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import GroupsPage from './pages/GroupsPage.jsx';
import GroupDetailPage from './pages/GroupDetailPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function AppLayout() {
  const { status, errorMessage, retryFetch } = useGroups();

  return (
    <div id="top" className="min-h-screen bg-[#f8f9fa] text-slate-900">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {status === 'loading' && (
          <section role="status" aria-live="polite" className="space-y-6">
            <p className="text-sm font-medium text-slate-600">
              Loading savings groups...
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((slot) => (
                <div
                  key={slot}
                  aria-hidden="true"
                  className="h-80 animate-pulse rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="h-5 w-2/3 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-1/2 rounded bg-slate-100" />
                  <div className="mt-6 h-2 w-full rounded bg-slate-100" />
                  <div className="mt-6 space-y-3">
                    <div className="h-8 rounded bg-slate-100" />
                    <div className="h-8 rounded bg-slate-100" />
                    <div className="h-8 rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {status === 'error' && (
          <section
            role="alert"
            className="mx-auto max-w-xl rounded-xl border border-rose-200 bg-white px-6 py-10 text-center"
          >
            <h1 className="text-lg font-semibold text-slate-900">
              Unable to load savings groups
            </h1>
            <p className="mt-2 text-sm text-slate-600">{errorMessage}</p>
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={retryFetch}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900"
              >
                Try again
              </button>
            </div>
          </section>
        )}

        {status === 'success' && (
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/groups" element={<GroupsPage />} />
            <Route path="/groups/:id" element={<GroupDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <GroupsProvider>
      <AppLayout />
    </GroupsProvider>
  );
}

import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import GroupsPage from './pages/GroupsPage.jsx';
import GroupDetailPage from './pages/GroupDetailPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import {
  clearSavedGroups,
  isValidGroupsData,
  loadSavedGroups,
  saveGroups,
} from './utils/storage.js';

function createGroupId(name, existingGroups) {
  const baseSlug =
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'group';

  const exists = existingGroups.some((group) => group.id === baseSlug);
  if (!exists) {
    return baseSlug;
  }

  return `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
}

export default function App() {
  const [groups, setGroups] = useState(() => loadSavedGroups() ?? []);
  const [status, setStatus] = useState(() =>
    loadSavedGroups() ? 'success' : 'loading'
  );
  const [errorMessage, setErrorMessage] = useState('');
  const [fetchRequest, setFetchRequest] = useState(() => ({
    active: !loadSavedGroups(),
    key: 0,
  }));

  useEffect(() => {
    if (!fetchRequest.active) {
      return undefined;
    }

    const controller = new AbortController();

    async function fetchGroups() {
      try {
        const response = await fetch('/groups.json', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Could not load savings groups (HTTP ${response.status}).`);
        }

        const data = await response.json();
        if (!isValidGroupsData(data)) {
          throw new Error('The loaded groups file is not in the expected format.');
        }

        setGroups(data);
        setStatus('success');
        setErrorMessage('');
        setFetchRequest((prev) => ({ ...prev, active: false }));
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }
        setStatus('error');
        setErrorMessage(
          error.message || 'Something went wrong while loading the savings groups.'
        );
      }
    }

    fetchGroups();

    return () => {
      controller.abort();
    };
  }, [fetchRequest]);

  useEffect(() => {
    if (status === 'success') {
      saveGroups(groups);
    }
  }, [groups, status]);

  function handleCreateGroup(formValues) {
    const newGroup = {
      id: createGroupId(formValues.name, groups),
      name: formValues.name.trim(),
      contributionAmount: Number(formValues.contributionAmount),
      frequency: formValues.frequency,
      startDate: formValues.startDate,
      members: [],
      contributions: [],
    };

    setGroups((prevGroups) => [...prevGroups, newGroup]);
    return newGroup;
  }

  function handleRecordContribution(groupId, contribution) {
    setGroups((prevGroups) =>
      prevGroups.map((group) => {
        if (group.id !== groupId) return group;

        const targetMember = group.members.find(
          (member) => member.id === contribution.memberId
        );
        if (!targetMember) return group;

        const newContribution = {
          id: `contrib-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          memberId: targetMember.id,
          memberName: targetMember.name,
          amount: contribution.amount,
          date: contribution.date,
        };

        return {
          ...group,
          members: group.members.map((member) =>
            member.id === targetMember.id ? { ...member, paid: true } : member
          ),
          contributions: [newContribution, ...(group.contributions ?? [])],
        };
      })
    );
  }

  function handleTogglePaid(groupId, memberId) {
    setGroups((prevGroups) =>
      prevGroups.map((group) => {
        if (group.id !== groupId) return group;
        return {
          ...group,
          members: group.members.map((member) =>
            member.id === memberId
              ? { ...member, paid: !member.paid }
              : member
          ),
        };
      })
    );
  }

  function handleAddMember(groupId, memberName) {
    const newMember = {
      id: `member-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: memberName,
      paid: false,
    };

    setGroups((prevGroups) =>
      prevGroups.map((group) =>
        group.id === groupId
          ? { ...group, members: [...group.members, newMember] }
          : group
      )
    );
  }

  function handleRemoveMember(groupId, memberId) {
    setGroups((prevGroups) =>
      prevGroups.map((group) =>
        group.id === groupId
          ? {
              ...group,
              members: group.members.filter((member) => member.id !== memberId),
            }
          : group
      )
    );
  }

  function handleRetry() {
    setStatus('loading');
    setErrorMessage('');
    setFetchRequest((prev) => ({ active: true, key: prev.key + 1 }));
  }

  function handleResetSampleData() {
    clearSavedGroups();
    setStatus('loading');
    setErrorMessage('');
    setFetchRequest((prev) => ({ active: true, key: prev.key + 1 }));
  }

  function handleClearDemoData() {
    setGroups([]);
  }

  return (
    <div id="top" className="min-h-screen bg-[#f8f9fa] text-slate-900">
      <Header onResetSampleData={handleResetSampleData} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {status === 'loading' && (
          <section
            role="status"
            aria-live="polite"
            className="space-y-6"
          >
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
                onClick={handleRetry}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900"
              >
                Try again
              </button>
            </div>
          </section>
        )}

        {status === 'success' && (
          <Routes>
            <Route path="/" element={<HomePage groups={groups} />} />
            <Route
              path="/groups"
              element={
                <GroupsPage
                  groups={groups}
                  onCreateGroup={handleCreateGroup}
                  onTogglePaid={handleTogglePaid}
                  onAddMember={handleAddMember}
                  onRemoveMember={handleRemoveMember}
                  onClearDemoData={handleClearDemoData}
                  onResetSampleData={handleResetSampleData}
                />
              }
            />
            <Route
              path="/groups/:id"
              element={
                <GroupDetailPage
                  groups={groups}
                  onTogglePaid={handleTogglePaid}
                  onAddMember={handleAddMember}
                  onRemoveMember={handleRemoveMember}
                  onRecordContribution={handleRecordContribution}
                />
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </main>
    </div>
  );
}

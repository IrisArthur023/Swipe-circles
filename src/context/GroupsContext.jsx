import { createContext, useCallback, useContext, useMemo } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { isValidGroupsData, STORAGE_KEY } from '../utils/storage.js';

export const GroupsContext = createContext(null);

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

export function GroupsProvider({ children }) {
  const [savedGroups, setSavedGroups, clearSavedGroups] = useLocalStorage(
    STORAGE_KEY,
    isValidGroupsData
  );

  const handleFetchSuccess = useCallback(
    (fetchedGroups) => {
      setSavedGroups(fetchedGroups);
    },
    [setSavedGroups]
  );

  const {
    status: fetchStatus,
    errorMessage,
    retry: retryFetch,
  } = useFetch('/groups.json', {
    enabled: savedGroups === null,
    validate: isValidGroupsData,
    onSuccess: handleFetchSuccess,
  });

  const groups = useMemo(() => savedGroups ?? [], [savedGroups]);
  const status = savedGroups !== null ? 'success' : fetchStatus;

  const totalCollected = useMemo(
    () =>
      groups.reduce(
        (sum, group) =>
          sum +
          group.members.filter((member) => member.paid).length *
            group.contributionAmount,
        0
      ),
    [groups]
  );

  const createGroup = useCallback(
    (formValues) => {
      const newGroup = {
        id: createGroupId(formValues.name, groups),
        name: formValues.name.trim(),
        contributionAmount: Number(formValues.contributionAmount),
        frequency: formValues.frequency,
        startDate: formValues.startDate,
        members: [],
        contributions: [],
      };

      setSavedGroups((prevGroups) => [...(prevGroups ?? []), newGroup]);
      return newGroup;
    },
    [groups, setSavedGroups]
  );

  const togglePaid = useCallback(
    (groupId, memberId) => {
      setSavedGroups((prevGroups) =>
        (prevGroups ?? []).map((group) => {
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
    },
    [setSavedGroups]
  );

  const addMember = useCallback(
    (groupId, memberName) => {
      const newMember = {
        id: `member-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: memberName,
        paid: false,
      };

      setSavedGroups((prevGroups) =>
        (prevGroups ?? []).map((group) =>
          group.id === groupId
            ? { ...group, members: [...group.members, newMember] }
            : group
        )
      );
    },
    [setSavedGroups]
  );

  const removeMember = useCallback(
    (groupId, memberId) => {
      setSavedGroups((prevGroups) =>
        (prevGroups ?? []).map((group) =>
          group.id === groupId
            ? {
                ...group,
                members: group.members.filter((member) => member.id !== memberId),
              }
            : group
        )
      );
    },
    [setSavedGroups]
  );

  const recordContribution = useCallback(
    (groupId, contribution) => {
      setSavedGroups((prevGroups) =>
        (prevGroups ?? []).map((group) => {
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
    },
    [setSavedGroups]
  );

  const resetSampleData = useCallback(() => {
    clearSavedGroups();
    retryFetch();
  }, [clearSavedGroups, retryFetch]);

  const clearDemoData = useCallback(() => {
    setSavedGroups([]);
  }, [setSavedGroups]);

  const value = useMemo(
    () => ({
      groups,
      status,
      errorMessage,
      totalCollected,
      createGroup,
      togglePaid,
      addMember,
      removeMember,
      recordContribution,
      retryFetch,
      resetSampleData,
      clearDemoData,
    }),
    [
      groups,
      status,
      errorMessage,
      totalCollected,
      createGroup,
      togglePaid,
      addMember,
      removeMember,
      recordContribution,
      retryFetch,
      resetSampleData,
      clearDemoData,
    ]
  );

  return (
    <GroupsContext.Provider value={value}>{children}</GroupsContext.Provider>
  );
}

export function useGroups() {
  const context = useContext(GroupsContext);
  if (!context) {
    throw new Error('useGroups must be used within a GroupsProvider.');
  }
  return context;
}

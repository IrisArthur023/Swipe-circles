export const STORAGE_KEY = 'swipe_susu_groups_v1';

export function isValidGroupsData(data) {
  if (!Array.isArray(data)) return false;

  return data.every(
    (group) =>
      group &&
      typeof group === 'object' &&
      typeof group.id === 'string' &&
      typeof group.name === 'string' &&
      typeof group.contributionAmount === 'number' &&
      Number.isFinite(group.contributionAmount) &&
      typeof group.frequency === 'string' &&
      (group.startDate === undefined || typeof group.startDate === 'string') &&
      Array.isArray(group.members) &&
      group.members.every(
        (member) =>
          member &&
          typeof member === 'object' &&
          typeof member.id === 'string' &&
          typeof member.name === 'string' &&
          typeof member.paid === 'boolean'
      ) &&
      (group.contributions === undefined ||
        (Array.isArray(group.contributions) &&
          group.contributions.every(
            (entry) =>
              entry &&
              typeof entry === 'object' &&
              typeof entry.id === 'string' &&
              typeof entry.memberId === 'string' &&
              typeof entry.memberName === 'string' &&
              typeof entry.amount === 'number' &&
              Number.isFinite(entry.amount) &&
              typeof entry.date === 'string'
          )))
  );
}

export function loadSavedGroups() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!isValidGroupsData(parsed)) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return parsed;
  } catch {
    // Remove unreadable/corrupted data so subsequent loads recover cleanly.
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors in restricted environments.
    }
    return null;
  }
}

export function saveGroups(groups) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
  } catch {
    // Ignore storage quota or private-browsing write errors.
  }
}

export function clearSavedGroups() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}

export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateCreateGroup(values) {
  const errors = {};

  if (!values.name || !values.name.trim()) {
    errors.name = 'Group name is required.';
  }

  if (values.contributionAmount === '' || values.contributionAmount === null || values.contributionAmount === undefined) {
    errors.contributionAmount = 'Contribution amount is required.';
  } else {
    const amount = Number(values.contributionAmount);
    if (!Number.isFinite(amount) || amount <= 0) {
      errors.contributionAmount = 'Contribution amount must be greater than 0.';
    }
  }

  if (!values.frequency || (values.frequency !== 'Weekly' && values.frequency !== 'Monthly')) {
    errors.frequency = 'Choose Weekly or Monthly frequency.';
  }

  if (!values.startDate) {
    errors.startDate = 'Start date is required.';
  }

  return errors;
}

export function validateRecordContribution(values, today = getTodayDateString()) {
  const errors = {};

  if (!values.memberId) {
    errors.memberId = 'Choose a member.';
  }

  if (values.amount === '' || values.amount === null || values.amount === undefined) {
    errors.amount = 'Contribution amount is required.';
  } else {
    const amount = Number(values.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      errors.amount = 'Amount must be greater than 0.';
    }
  }

  if (!values.date) {
    errors.date = 'Contribution date is required.';
  } else if (values.date > today) {
    errors.date = 'Contribution date cannot be in the future.';
  }

  return errors;
}

import { useState } from 'react';
import { useGroups } from '../context/GroupsContext.jsx';
import Field from './Field.jsx';
import {
  getTodayDateString,
  validateRecordContribution,
} from '../utils/validation.js';

const INITIAL_VALUES = {
  memberId: '',
  amount: '',
  date: '',
};

export default function RecordContributionForm({ group }) {
  const { recordContribution } = useGroups();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const memberOptions = group.members.map((member) => ({
    value: member.id,
    label: member.name,
  }));

  const hasMembers = memberOptions.length > 0;

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (successMessage) {
      setSuccessMessage('');
    }
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateRecordContribution(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessMessage('');
      return;
    }

    recordContribution(group.id, {
      memberId: values.memberId,
      amount: Number(values.amount),
      date: values.date,
    });

    setValues(INITIAL_VALUES);
    setErrors({});
    setSuccessMessage('Contribution recorded and member marked as paid.');
  }

  return (
    <section
      aria-labelledby="record-contribution-heading"
      className="rounded-xl border border-slate-200 bg-white p-6"
    >
      <h2
        id="record-contribution-heading"
        className="text-base font-semibold tracking-tight text-slate-900"
      >
        Record contribution
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Log a payment for a circle member. Recorded entries are saved locally.
      </p>

      {!hasMembers && (
        <p className="mt-3 text-sm font-medium text-amber-800">
          Add at least one member to this group before recording a contribution.
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
        <Field
          id="contribution-member"
          name="memberId"
          label="Member"
          type="select"
          value={values.memberId}
          onChange={handleChange}
          options={memberOptions}
          emptyOptionLabel="Choose a member"
          error={errors.memberId}
          disabled={!hasMembers}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            id="contribution-amount"
            name="amount"
            label="Amount (GH₵)"
            type="number"
            min="1"
            step="any"
            value={values.amount}
            onChange={handleChange}
            placeholder={String(group.contributionAmount)}
            error={errors.amount}
            disabled={!hasMembers}
          />

          <Field
            id="contribution-date"
            name="date"
            label="Date"
            type="date"
            max={getTodayDateString()}
            value={values.date}
            onChange={handleChange}
            error={errors.date}
            disabled={!hasMembers}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            disabled={!hasMembers}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
          >
            Record contribution
          </button>

          {successMessage && (
            <p role="status" className="text-xs font-medium text-emerald-800">
              {successMessage}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}

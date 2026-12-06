import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGroups } from '../context/GroupsContext.jsx';
import Field from './Field.jsx';
import { validateCreateGroup } from '../utils/validation.js';

const INITIAL_VALUES = {
  name: '',
  contributionAmount: '',
  frequency: '',
  startDate: '',
};

const FREQUENCY_OPTIONS = [
  { value: 'Weekly', label: 'Weekly' },
  { value: 'Monthly', label: 'Monthly' },
];

export default function CreateGroupForm() {
  const { createGroup } = useGroups();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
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
    const validationErrors = validateCreateGroup(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newGroup = createGroup(values);
    setValues(INITIAL_VALUES);
    setErrors({});
    navigate(`/groups/${newGroup.id}`);
  }

  return (
    <section
      aria-labelledby="create-group-heading"
      className="mb-8 rounded-xl border border-slate-200 bg-white p-6"
    >
      <div className="mb-4">
        <h2
          id="create-group-heading"
          className="text-lg font-semibold tracking-tight text-slate-900"
        >
          Create group
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Start a new susu circle and open its ledger page immediately.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field
            id="create-group-name"
            name="name"
            label="Group name"
            type="text"
            value={values.name}
            onChange={handleChange}
            placeholder="e.g. Tema Harbour Guild"
            error={errors.name}
          />

          <Field
            id="create-group-amount"
            name="contributionAmount"
            label="Contribution amount (GH₵)"
            type="number"
            min="1"
            step="any"
            value={values.contributionAmount}
            onChange={handleChange}
            placeholder="e.g. 200"
            error={errors.contributionAmount}
          />

          <Field
            id="create-group-frequency"
            name="frequency"
            label="Frequency"
            type="select"
            value={values.frequency}
            onChange={handleChange}
            options={FREQUENCY_OPTIONS}
            emptyOptionLabel="Select frequency"
            error={errors.frequency}
          />

          <Field
            id="create-group-start-date"
            name="startDate"
            label="Start date"
            type="date"
            value={values.startDate}
            onChange={handleChange}
            error={errors.startDate}
          />
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900"
          >
            Create group
          </button>
        </div>
      </form>
    </section>
  );
}

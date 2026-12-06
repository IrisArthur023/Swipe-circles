export default function Field({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  options = [],
  placeholder,
  emptyOptionLabel = 'Select an option',
  error,
  min,
  max,
  step,
  disabled = false,
}) {
  const errorId = `${id}-error`;
  const controlClassName = `min-h-[44px] w-full rounded-lg border bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 disabled:bg-slate-50 disabled:text-slate-500 ${
    error ? 'border-rose-500' : 'border-slate-300'
  }`;

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-slate-800"
      >
        {label}
      </label>

      <div className="mt-1.5">
        {type === 'select' ? (
          <select
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={controlClassName}
          >
            <option value="">{emptyOptionLabel}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={id}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={controlClassName}
          />
        )}
      </div>

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}

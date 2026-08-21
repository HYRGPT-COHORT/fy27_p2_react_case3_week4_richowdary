function FormField({
  id,
  name,
  label,
  type = 'text',
  value,
  placeholder,
  autoComplete,
  inputMode,
  minLength,
  error,
  onChange,
  onBlur,
}) {
  const errorId = `${id}-error`;
 
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name || id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        minLength={minLength}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        required
      />
      {error ? (
        <span className="field-error" id={errorId}>
          {error}
        </span>
      ) : null}
    </div>
  );
}
 
export default FormField;
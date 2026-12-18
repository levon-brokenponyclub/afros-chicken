type Props = {
  label: string;
  name: string; // must match a name in LABELS in app/api/send/route.ts to appear in the email
  type?: React.HTMLInputTypeAttribute;
  required?: boolean;
  accept?: string;
  full?: boolean; // spans both form columns
  multiline?: boolean;
  options?: string[]; // renders a dropdown
};

export function Field({ label, name, type = 'text', required, accept, full, multiline, options }: Props) {
  const id = `f-${name}`;
  return (
    <div className={full ? 'field field--full' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select id={id} name={name}>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : multiline ? (
        <textarea id={id} name={name} />
      ) : (
        <input id={id} name={name} type={type} required={required} accept={accept} />
      )}
    </div>
  );
}

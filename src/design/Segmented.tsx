import { useId } from "react";

interface Props<T extends string> {
  label: string;
  hint: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

/** A labelled choice between a few options, built on native radio buttons. */
export function Segmented<T extends string>({ label, hint, value, options, onChange }: Props<T>) {
  const name = useId();
  return (
    <fieldset className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-5">
      <legend className="sr-only">{label}</legend>
      <div>
        <p className="font-semibold" aria-hidden>{label}</p>
        <p className="text-muted">{hint}</p>
      </div>
      <div className="flex rounded-md border border-line-strong p-0.5">
        {options.map((option) => (
          <label
            key={option.value}
            className="cursor-pointer rounded-sm px-3.5 py-1.5 font-medium text-muted transition-colors duration-150 hover:text-ink has-checked:bg-raised has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-accent"
          >
            <input type="radio" name={name} className="sr-only" checked={option.value === value} onChange={() => onChange(option.value)} />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

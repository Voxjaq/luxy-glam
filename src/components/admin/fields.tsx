import type { InputHTMLAttributes } from 'react';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Checkbox({ label, ...props }: CheckboxProps) {
  return (
    <label className="flex min-h-11 items-center gap-3 text-sm has-disabled:opacity-50">
      <input type="checkbox" className="h-5 w-5 shrink-0 accent-bronze" {...props} />
      {label}
    </label>
  );
}

export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="border border-rose/30 bg-rose/5 px-4 py-3 text-sm">
      {message}
    </p>
  );
}

export function StatusTag({ on, children }: { on: boolean; children: string }) {
  return (
    <span className={on ? 'bg-espresso px-2 py-0.5 text-xs text-ivory' : 'bg-nude px-2 py-0.5 text-xs text-espresso'}>
      {children}
    </span>
  );
}

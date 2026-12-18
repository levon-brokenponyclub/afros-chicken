'use client';

import { useEffect, useState } from 'react';

// A date picker that can't go back in time: the earliest date is set to today when the page loads
// (pages are prerendered, so "today" has to come from the visitor's browser). app/api/send/route.ts
// rejects past dates too. Same markup as <Field> so the form styles apply.
export function FutureDateField({ label, name }: { label: string; name: string }) {
  const id = `f-${name}`;
  const [min, setMin] = useState<string>();
  useEffect(() => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    setMin(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`);
  }, []);
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={name} type="date" min={min} />
    </div>
  );
}

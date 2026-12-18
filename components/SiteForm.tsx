'use client';

import { useEffect, useRef, useState } from 'react';

const CV_MAX_BYTES = 3 * 1024 * 1024;
const SEND_ERROR = 'Sorry — we couldn’t send that just now. Please try again.';
const NETWORK_ERROR = 'Sorry — we couldn’t send that just now. Please check your connection and try again.';

const readBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

type Props = {
  form: 'feedback' | 'contact' | 'functions' | 'franchising' | 'careers'; // picks the recipient in app/api/send
  submit: React.ReactNode;
  submitClassName?: string;
  note?: string;
  done: string;
  children: React.ReactNode;
};

/** Posts its fields as JSON to /api/send. A CV file travels base64-encoded. */
export function SiteForm({ form, submit, submitClassName = 'btn btn--primary', note = '', done, children }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus();
  }, [status]);

  const onSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const data: Record<string, unknown> = { form };
    let cv: File | undefined;
    for (const [key, value] of new FormData(e.currentTarget)) {
      if (typeof value === 'string') data[key] = value;
      else if (value.size) cv = value;
    }
    if (cv && cv.size > CV_MAX_BYTES) return setError('Your CV is too big — the limit is 3 MB.');
    if (cv && !/\.(pdf|docx?)$/i.test(cv.name)) return setError('Please upload your CV as a PDF or Word document.');

    setError('');
    setStatus('sending');
    try {
      if (cv) data.cv = { filename: cv.name, content: await readBase64(cv) };
      const res = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) return setStatus('sent');
      const body = await res.json().catch(() => ({}));
      setError(body.error || SEND_ERROR);
    } catch {
      setError(NETWORK_ERROR);
    }
    setStatus('idle');
  };

  const sending = status === 'sending';
  return (
    <form
      className={status === 'idle' ? 'form' : `form is-${status}`}
      action="/api/send"
      method="post"
      onSubmit={onSubmit}
    >
      {children}
      <div className="form__hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form__foot">
        <span className={error ? 'form__note is-error' : 'form__note'} role="status">
          {sending ? 'Sending…' : error || note}
        </span>
        <button className={submitClassName} type="submit" aria-disabled={sending || undefined}>
          {submit}
        </button>
      </div>
      <div className="form__done" tabIndex={-1} ref={doneRef}>
        {done}
      </div>
    </form>
  );
}

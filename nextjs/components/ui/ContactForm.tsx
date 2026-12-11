'use client';

import { useState, type FormEvent } from 'react';

const OK = 'Thank you. A coach will call within one working day to book your test.';
const ERROR = 'Please add your name and a valid email address.';

/** The booking form. It only checks the fields and shows a line: nothing is sent anywhere yet. */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const ok = form.checkValidity();
    setStatus(ok ? OK : ERROR);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct-form" action="#" method="post" noValidate data-8b-motion="rise" data-8b-enter="86%" data-8b-items=":scope > *" onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Main sport</span>
        <select name="sport">
          <option>Running</option>
          <option>Cycling</option>
          <option>Swimming</option>
          <option>Court sports</option>
          <option>Strength</option>
          <option>More than one</option>
        </select>
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Your goal (optional)</span>
        <textarea name="goal" rows={3} />
      </label>
      {" "}
      <div className="ct-send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Request a slot</span>
        </button>
        {" "}
        <p className="ct-status m-text-4" role="status" data-ok={OK} data-error={ERROR}>{status}</p>
      </div>
    </form>
  );
}

"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** Asks for the Google Play account here, so the email never arrives with that line blank. */
export function BetaRequest({ email, t }: { email: string; t: Dictionary["beta"] }) {
  const [account, setAccount] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const mailto = `mailto:${email}?subject=${encodeURIComponent(t.emailSubject)}&body=${encodeURIComponent(t.emailBody + account.trim())}`;

  return (
    <form
      ref={form}
      className="beta-form"
      onSubmit={(e) => {
        e.preventDefault();
        location.href = mailto;
      }}
    >
      <label htmlFor="beta-account">{t.accountLabel}</label>
      <input
        id="beta-account"
        type="email"
        required
        autoComplete="email"
        placeholder={t.accountPlaceholder}
        value={account}
        onChange={(e) => setAccount(e.target.value)}
      />
      <button className="store" type="submit">{t.emailCta}</button>
      <p className="beta-alt">
        {t.alternative}{" "}
        <a
          href={mailto}
          onClick={(e) => {
            if (!form.current?.reportValidity()) e.preventDefault();
          }}
        >
          {email}
        </a>
      </p>
    </form>
  );
}

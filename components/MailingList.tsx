"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

/**
 * Inline mailing-list sign-up on the footer's blue, no third-party widget or popup.
 * No backend: it composes the sign-up request in the visitor's email app.
 */
export default function MailingList() {
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const body = `Please add me to the Samasthala mailing list.\n\nName: ${name}\nEmail: ${email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Mailing list sign-up")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = "min-h-[46px] w-full bg-white/10 px-4 font-sans text-[0.9375rem] text-white outline-none placeholder:text-white/60 focus:bg-white/15 focus:ring-2 focus:ring-[#a9c7ef]";

  return (
    <form onSubmit={submit} className="grid gap-2 sm:grid-cols-[1fr_1.4fr_auto]">
      <label className="sr-only" htmlFor="ml-name">First name</label>
      <input id="ml-name" name="name" placeholder="First name" autoComplete="given-name" className={field} />
      <label className="sr-only" htmlFor="ml-email">Email</label>
      <input id="ml-email" name="email" type="email" required placeholder="Email address" autoComplete="email" className={field} />
      <button type="submit" className="btn btn-light">
        Join
      </button>
      <p className="t-small text-white/65 sm:col-span-3" aria-live="polite">
        {sent ? "Your email app should now be open with your sign-up ready to send." : "New dates and early-booking offers, a few times a year."}
      </p>
    </form>
  );
}

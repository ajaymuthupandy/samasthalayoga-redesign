"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const field =
  "w-full bg-mist px-4 py-3.5 font-sans text-base text-ink outline-none transition-colors placeholder:text-soft focus:bg-pale focus:ring-2 focus:ring-brand";

/** No backend: composes the enquiry in the visitor's email app (or WhatsApp when a number is configured). */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function compose(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = `${data.get("first")} ${data.get("last")}`.trim();
    const body = `${data.get("message")}\n\n— ${name}\n${data.get("email")}`;
    const subject = `YTT enquiry from ${name}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  function whatsapp(form: HTMLFormElement | null) {
    if (!form || !site.whatsapp) return;
    const data = new FormData(form);
    const text = `Hi Samasthala Yoga, I'm ${data.get("first")} ${data.get("last")}. ${data.get("message") ?? ""}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  return (
    <form onSubmit={compose} className="flex h-full flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="sr-only" htmlFor="first">First name</label>
        <input id="first" name="first" required placeholder="First name *" autoComplete="given-name" className={field} />
        <label className="sr-only" htmlFor="last">Last name</label>
        <input id="last" name="last" required placeholder="Last name *" autoComplete="family-name" className={field} />
      </div>
      <label className="sr-only" htmlFor="email">Email</label>
      <input id="email" name="email" type="email" required placeholder="Email address *" autoComplete="email" className={field} />
      <label className="sr-only" htmlFor="message">Message</label>
      <textarea id="message" name="message" required rows={5} placeholder="Your question or message *" className={`${field} min-h-36 flex-1 resize-y`} />
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn">Send enquiry</button>
        {site.whatsapp && (
          <button type="button" className="link-arrow text-brand" onClick={(e) => whatsapp(e.currentTarget.form)}>
            WhatsApp us
          </button>
        )}
      </div>
      <p className="t-small text-soft" aria-live="polite">
        {sent
          ? `Your email app should now be open. If not, write to us at ${site.email}.`
          : "Sending opens your email app with your message ready to go."}
      </p>
    </form>
  );
}

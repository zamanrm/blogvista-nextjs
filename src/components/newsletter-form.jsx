"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setMessage("Thanks for trying the demo. This form is ready to connect to a mailing list.");
    setEmail("");
  }

  return (
    <form className="w-full flex-1 md:max-w-[450px]" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1 rounded-[9px] border border-[#dce3ee] bg-white p-2 sm:flex-row sm:p-[5px]">
        <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
        <input
          className="min-h-10 w-full min-w-0 bg-transparent px-2.5 text-[11px] text-[#2d394b] outline-none placeholder:text-[#9ba3ae]"
          autoComplete="email"
          id="newsletter-email"
          name="email"
          onChange={(event) => {
            setEmail(event.target.value);
            setMessage("");
          }}
          placeholder="Your email address"
          required
          type="email"
          value={email}
        />
        <button className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2865dc] px-3.5 py-3 text-xs font-bold text-white transition hover:-translate-y-px hover:bg-[#174fbf]" type="submit">
          Join the newsletter <span aria-hidden="true">→</span>
        </button>
      </div>
      <p className="mx-0.5 mt-2 min-h-3 text-[9px] text-[#7d8999]" aria-live="polite">
        {message || "Thoughtful reads, no noise. Unsubscribe whenever you like."}
      </p>
    </form>
  );
}

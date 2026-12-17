"use client";

import { useState } from "react";
import { Band } from "@/components/panel";
import { profile } from "@/data/profile";

const feelings = ["Love it", "Pretty good", "It's okay", "Needs work"];
const field =
  "w-full border border-dashed border-chip-line bg-background px-3 py-2 text-sm outline-none transition-colors placeholder:text-label focus:border-foreground";

/** A small "let's talk" form: opens the visitor's mail app with the note filled in. */
export function LetsTalk() {
  const [feeling, setFeeling] = useState(feelings[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Portfolio feedback: ${feeling}`;
    const body = `${message}\n\n${name ? `— ${name}` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Band edge="bottom" columnClassName="p-4 sm:p-6">
      <h2 className="text-lg font-semibold">Let’s talk</h2>
      <p className="mt-1 text-sm leading-6 text-muted">
        How does the site feel? Tell me what works, what doesn’t, or just say hi.
      </p>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <fieldset>
          <legend className="sr-only">How the site feels</legend>
          <div role="radiogroup" className="flex flex-wrap gap-2">
            {feelings.map((f) => (
              <button
                key={f}
                type="button"
                role="radio"
                aria-checked={feeling === f}
                onClick={() => setFeeling(f)}
                className={`border border-dashed px-3 py-1 font-mono text-xs transition-colors ${
                  feeling === f ? "border-foreground bg-chip text-foreground" : "border-chip-line text-nav-muted hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </fieldset>
        <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" aria-label="Your name" autoComplete="name" />
        <textarea className={`${field} min-h-28 resize-y`} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your message" aria-label="Your message" required />
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="border border-dashed border-foreground bg-chip px-4 py-2 font-mono text-xs transition-colors hover:bg-chip-line">
            Send message
          </button>
          <p className="text-xs text-label" aria-live="polite">
            {sent ? "Your mail app should open with the message ready to send." : "This opens your mail app with the note filled in."}
          </p>
        </div>
      </form>
    </Band>
  );
}

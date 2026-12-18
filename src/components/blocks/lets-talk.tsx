"use client";

import { useState } from "react";
import { Band } from "@/components/panel";
import { profile } from "@/data/profile";

const feelings = ["Love it", "Pretty good", "It's okay", "Needs work"];
const field =
  "w-full border border-dashed border-chip-line bg-background px-3 py-2 text-sm outline-none transition-colors placeholder:text-label focus:border-foreground";

// Web3Forms access keys are public by design; they only let a form send mail to the key's owner.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "1c2fac36-25de-49bf-bdca-005abce714b3";

type Status = "idle" | "sending" | "sent" | "error";

/** A small "let's talk" form. It posts to Web3Forms, which emails the note to Yash; on failure it falls back to the mail app. */
export function LetsTalk() {
  const [feeling, setFeeling] = useState(feelings[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (form.get("botcheck")) return; // hidden field only bots fill in
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio feedback: ${feeling}`,
          from_name: name || "Portfolio visitor",
          name: name || "Anonymous",
          feeling,
          message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error("rejected");
      setStatus("sent");
      setMessage("");
      setName("");
    } catch {
      setStatus("error");
      const body = `${message}\n\n${name ? `— ${name}` : ""}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio feedback: ${feeling}`)}&body=${encodeURIComponent(body)}`;
    }
  };

  return (
    <Band edge="bottom" columnClassName="p-4 sm:p-6">
      <h2 className="text-lg font-semibold">Let’s talk</h2>
      <p className="mt-1 text-sm leading-6 text-muted">
        How does the site feel? Tell me what works, what doesn’t, or just say hi.
      </p>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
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
          <button type="submit" disabled={status === "sending"} className="border border-dashed border-foreground bg-chip px-4 py-2 font-mono text-xs transition-colors hover:bg-chip-line disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className="text-xs text-label" aria-live="polite">
            {status === "sent"
              ? "Thanks! Your message reached me."
              : status === "error"
                ? "Couldn't send it here, so your mail app should open instead."
                : "Goes straight to my inbox."}
          </p>
        </div>
      </form>
    </Band>
  );
}

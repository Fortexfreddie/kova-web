"use client";

import { useEffect, useRef, useState } from "react";

import { site } from "@/lib/site";

type Role = "student" | "agent" | "vendor" | "curious";

const roleLabels: Record<Role, string> = {
  student: "Student / renter",
  agent: "Property agent",
  vendor: "Campus vendor",
  curious: "Just following along",
};

export function LaunchDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [role, setRole] = useState<Role>("student");
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const open = (nextRole: Role = "student") => {
      setRole(nextRole);
      setSubmitted(false);
      const dialog = dialogRef.current;
      if (!dialog) return;
      if (!dialog.open) dialog.showModal();
      window.setTimeout(() => emailRef.current?.focus(), 160);
    };

    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as HTMLElement).closest<HTMLElement>("[data-launch]");
      if (!trigger) return;
      event.preventDefault();
      const nextRole = (trigger.dataset.role as Role | undefined) ?? "student";
      open(nextRole);
    };

    const onCustom = (event: Event) => {
      const detail = (event as CustomEvent<{ role?: Role }>).detail;
      open(detail?.role ?? "student");
    };

    document.addEventListener("click", onClick);
    window.addEventListener("kova:launch", onCustom);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("kova:launch", onCustom);
    };
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) return;

    const subject = `Kova launch list — ${roleLabels[role]}`;
    const body = [
      `Hi Kova team,`,
      ``,
      `Please add me to the launch list.`,
      ``,
      `Email: ${cleanEmail}`,
      `I'm joining as: ${roleLabels[role]}`,
      ``,
      `Sent from kovadml.com`,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      className="launch-dialog"
      ref={dialogRef}
      aria-labelledby="launch-dialog-title"
      onClose={() => setSubmitted(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="launch-dialog__inner">
        <button
          className="launch-dialog__close"
          type="button"
          aria-label="Close launch list"
          onClick={close}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1.5 1.5l11 11M12.5 1.5l-11 11" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>

        <div className="launch-dialog__mark">
          <img
            src="/brand/kova-logo-main.svg"
            alt="Kova"
            width="150"
            height="34"
          />
        </div>

        {submitted ? (
          <div className="launch-dialog__success">
            <h2 id="launch-dialog-title">Almost done.</h2>
            <p>
              Your email app should be opening with your details ready to send. Send that
              message and you&apos;re on the list. If it didn&apos;t open, email us directly at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            <div className="launch-dialog__success-actions">
              <a className="btn btn--light" href={`mailto:${site.email}`}>
                Email the team
              </a>
              <button className="btn btn--outline-light" type="button" onClick={close}>
                Back to the site
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 id="launch-dialog-title">We&apos;re launching soon.</h2>
            <p className="launch-dialog__copy">
              We are putting the finishing touches on Kova for iOS &amp; Android.
              Join the launch list and we&apos;ll send the launch date, early
              access and occasional updates.
            </p>

            <form className="launch-form" onSubmit={handleSubmit}>
              <label>
                I&apos;m joining as
                <select
                  value={role}
                  onChange={(event) => setRole(event.target.value as Role)}
                  name="role"
                >
                  <option value="student">Student / renter</option>
                  <option value="agent">Property agent</option>
                  <option value="vendor">Campus vendor</option>
                  <option value="curious">Just following along</option>
                </select>
              </label>
              <label>
                Email address
                <input
                  ref={emailRef}
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </label>
              <button className="btn btn--brand" type="submit">
                Open email to join
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
              <p className="launch-form__note">
                This opens your email app with a ready-to-send message to{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>. Prefer social?{" "}
                <a href={site.instagram} target="_blank" rel="noreferrer">
                  Follow @kova_dml
                </a>
                .
              </p>
            </form>
          </>
        )}

        {!submitted && (
          <div className="launch-dialog__social">
            <span>Follow along on</span>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram {site.instagramHandle}
            </a>
          </div>
        )}
      </div>
    </dialog>
  );
}

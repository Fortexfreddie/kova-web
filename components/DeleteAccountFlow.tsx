"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { DeleteConfirmDialog } from "@/components/DeleteConfirmDialog";
import type { DeletionErrorCode } from "@/lib/account-deletion";

type Step = "email" | "code" | "confirm" | "done";

const COOLDOWN_SECONDS = 60;

function requestMessage(code: DeletionErrorCode) {
  if (code === "RATE_LIMITED") {
    return "You asked for a code a moment ago. Wait a minute, then try again.";
  }
  if (code === "INVALID_EMAIL") {
    return "That doesn't look like a valid email address.";
  }
  if (code === "UNAVAILABLE") {
    return "Kova can't reach the server right now. Try again in a few minutes.";
  }
  return "We couldn't send the code. Try again in a few minutes.";
}

function verifyMessage(code: DeletionErrorCode) {
  if (code === "RATE_LIMITED") {
    return "Too many attempts. Try again in about an hour.";
  }
  if (code === "INVALID_CODE") {
    return "That code is wrong or has expired. Check the 4 digits, or send a new code.";
  }
  if (code === "UNAVAILABLE") {
    return "Kova can't reach the server right now. Try again in a few minutes.";
  }
  return "We couldn't check that code. Try again in a few minutes.";
}

function deleteMessage(code: DeletionErrorCode) {
  if (code === "SESSION_EXPIRED") {
    return "That authorization expired. Request a new code to continue.";
  }
  if (code === "UNAVAILABLE") {
    return "Kova can't reach the server right now. Try again in a few minutes.";
  }
  return "We couldn't delete the account. Try again in a few minutes.";
}

async function errorCodeFrom(response: Response): Promise<DeletionErrorCode> {
  try {
    const body = (await response.json()) as { code?: unknown };
    return typeof body.code === "string"
      ? (body.code as DeletionErrorCode)
      : "UNKNOWN";
  } catch {
    return "UNKNOWN";
  }
}

export function DeleteAccountFlow() {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const emailRef = useRef<HTMLInputElement>(null);
  const otpRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLHeadingElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  useEffect(() => {
    if (!started.current) {
      started.current = true;
      return;
    }

    if (step === "email") emailRef.current?.focus();
    if (step === "code") otpRef.current?.focus();
    if (step === "confirm") confirmRef.current?.focus();
    if (step === "done") doneRef.current?.focus();
  }, [step]);

  const sendCode = async (address: string) => {
    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/account-deletion/request/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: address }),
      });

      if (!response.ok) {
        setError(requestMessage(await errorCodeFrom(response)));
        return false;
      }

      setCooldown(COOLDOWN_SECONDS);
      return true;
    } catch {
      setError(requestMessage("UNAVAILABLE"));
      return false;
    } finally {
      setPending(false);
    }
  };

  const onSubmitEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const address = email.trim();
    if (!address) return;
    setEmail(address);

    if (await sendCode(address)) setStep("code");
  };

  const onResend = async () => {
    if (cooldown > 0 || pending) return;
    await sendCode(email);
  };

  const onSubmitCode = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (otp.length !== 4) {
      setError("Enter all 4 digits.");
      return;
    }

    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/account-deletion/verify/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      if (!response.ok) {
        setError(verifyMessage(await errorCodeFrom(response)));
        return;
      }

      const body = (await response.json()) as { token?: unknown };
      if (typeof body.token !== "string" || !body.token) {
        setError(verifyMessage("UNKNOWN"));
        return;
      }

      setToken(body.token);
      setStep("confirm");
    } catch {
      setError(verifyMessage("UNAVAILABLE"));
    } finally {
      setPending(false);
    }
  };

  const onDelete = async () => {
    if (!token) {
      setDialogOpen(false);
      setError(deleteMessage("SESSION_EXPIRED"));
      setStep("email");
      return;
    }

    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/account-deletion/", {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        setDialogOpen(false);
        setToken(null);
        setOtp("");
        setStep("done");
        return;
      }

      const code = await errorCodeFrom(response);
      setDialogOpen(false);
      setError(deleteMessage(code));

      if (code === "SESSION_EXPIRED") {
        setToken(null);
        setOtp("");
        setStep("email");
      }
    } catch {
      setDialogOpen(false);
      setError(deleteMessage("UNAVAILABLE"));
    } finally {
      setPending(false);
    }
  };

  const reset = () => {
    setStep("email");
    setOtp("");
    setToken(null);
    setError(null);
  };

  if (step === "done") {
    return (
      <div className="account-delete__card account-delete__done" role="status">
        <h2
          className="account-delete__subtitle"
          ref={doneRef}
          tabIndex={-1}
        >
          Your Kova account was deleted.
        </h2>
        <p className="account-delete__note">
          Conversations and transaction records stay, without your profile
          attached, as described in the <Link href="/privacy/">privacy policy</Link>.
        </p>
        <Link className="btn btn--primary" href="/">
          Back to Kova
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="account-delete__card">
        {step === "email" && (
          <form className="account-delete__form" onSubmit={onSubmitEmail}>
            <label className="account-delete__label" htmlFor="delete-email">
              Email on your Kova account
            </label>
            <input
              className="account-delete__input"
              id="delete-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              ref={emailRef}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={pending}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "delete-error" : undefined}
            />
            <button
              className="btn btn--primary account-delete__action"
              type="submit"
              disabled={pending}
              aria-busy={pending}
            >
              {pending ? "Sending…" : "Send code"}
            </button>
            <p className="account-delete__note">
              If that email has a Kova account, we&apos;ll request a code. It may
              take a minute to arrive.
            </p>
          </form>
        )}

        {step === "code" && (
          <form className="account-delete__form" onSubmit={onSubmitCode}>
            <h2 className="account-delete__subtitle">Enter the 4-digit code</h2>
            <p className="account-delete__note">
              If there&apos;s a Kova account for <strong>{email}</strong>, a code
              should arrive shortly. Check your spam folder if you don&apos;t see
              it.
            </p>
            <input
              className="account-delete__input account-delete__input--code"
              id="delete-otp"
              name="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={4}
              pattern="[0-9]*"
              required
              ref={otpRef}
              value={otp}
              onChange={(event) =>
                setOtp(event.target.value.replace(/\D/g, "").slice(0, 4))
              }
              disabled={pending}
              aria-label="4-digit code"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "delete-error" : undefined}
            />
            <button
              className="btn btn--primary account-delete__action"
              type="submit"
              disabled={pending}
              aria-busy={pending}
            >
              {pending ? "Checking…" : "Verify code"}
            </button>
            <div className="account-delete__links">
              <button
                className="link-arrow"
                type="button"
                onClick={onResend}
                disabled={pending || cooldown > 0}
              >
                {cooldown > 0
                  ? `Send a new code in ${cooldown}s`
                  : "Send a new code"}
              </button>
              <button
                className="link-arrow"
                type="button"
                onClick={reset}
                disabled={pending}
              >
                Use a different email
              </button>
            </div>
          </form>
        )}

        {step === "confirm" && (
          <div className="account-delete__form">
            <h2
              className="account-delete__subtitle"
              ref={confirmRef}
              tabIndex={-1}
            >
              Delete this account?
            </h2>
            <p className="account-delete__note">
              You verified <strong>{email}</strong>. Your profile, listings,
              saved items and settings are removed. This can&apos;t be undone.
            </p>
            <button
              className="btn account-delete__danger account-delete__action"
              type="button"
              onClick={() => {
                setError(null);
                setDialogOpen(true);
              }}
              disabled={pending}
            >
              Delete this account
            </button>
            <div className="account-delete__links">
              <button
                className="link-arrow"
                type="button"
                onClick={reset}
                disabled={pending}
              >
                Keep my account
              </button>
            </div>
          </div>
        )}

        {error && (
          <p className="account-delete__error" id="delete-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <DeleteConfirmDialog
        open={dialogOpen}
        email={email}
        pending={pending}
        onCancel={() => setDialogOpen(false)}
        onConfirm={onDelete}
      />
    </>
  );
}

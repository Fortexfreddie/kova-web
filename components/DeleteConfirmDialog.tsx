"use client";

import { useEffect, useRef } from "react";

type DeleteConfirmDialogProps = {
  open: boolean;
  email: string;
  pending: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteConfirmDialog({
  open,
  email,
  pending,
  onCancel,
  onConfirm,
}: DeleteConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const keepRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      keepRef.current?.focus();
    }

    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      className="delete-dialog"
      ref={dialogRef}
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-note"
      onClose={onCancel}
      onClick={(event) => {
        if (event.target === event.currentTarget && !pending) onCancel();
      }}
    >
      <div className="delete-dialog__inner">
        <h2 className="delete-dialog__title" id="delete-dialog-title">
          Delete this Kova account?
        </h2>

        <p className="delete-dialog__account">{email}</p>

        <p className="delete-dialog__note" id="delete-dialog-note">
          This can&apos;t be undone. Your profile, listings, saved items and
          settings are removed. Conversations and transaction records stay,
          without your profile attached. Read the{" "}
          <a href="/privacy/">privacy policy</a>.
        </p>

        <div className="delete-dialog__actions">
          <button
            className="btn delete-dialog__keep"
            type="button"
            ref={keepRef}
            onClick={onCancel}
            disabled={pending}
          >
            Keep my account
          </button>

          <button
            className="btn delete-dialog__confirm"
            type="button"
            onClick={onConfirm}
            disabled={pending}
            aria-busy={pending}
          >
            {pending ? "Deleting…" : "Delete account permanently"}
          </button>
        </div>
      </div>
    </dialog>
  );
}

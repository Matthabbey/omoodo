"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "../../lib/utils";

export interface ModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
  /** Id of the element that names the dialog (usually its heading). */
  readonly labelledBy: string;
  /** Id of the element that describes the dialog, if any. */
  readonly describedBy?: string;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Centred modal dialog built on the native `<dialog>` element: `showModal()` provides the focus trap,
 * Escape to close, the inert page behind and top-layer stacking. Focus starts on the first element
 * marked `data-autofocus`, and the browser returns it to the trigger on close. Backdrop clicks close it.
 */
export function Modal({ open, onClose, labelledBy, describedBy, className, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) dialogRef.current?.close();
  }

  return (
    <dialog
      aria-describedby={describedBy}
      aria-labelledby={labelledBy}
      className={cn(
        "m-auto w-[min(28rem,calc(100%-2rem))] max-w-none rounded-3xl bg-surface p-0 text-foreground shadow-2xl backdrop:bg-deep/55",
        className,
      )}
      onClick={closeOnBackdrop}
      onClose={onClose}
      ref={dialogRef}
    >
      <div className="p-6 sm:p-8">{children}</div>
    </dialog>
  );
}

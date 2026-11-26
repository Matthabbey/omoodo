"use client";

import { CircleCheck, MessageCircle } from "lucide-react";
import { CONTACT_PAGE_COPY } from "../../constants/contact";
import { cn } from "../../lib/utils";
import type { RequestSentDetails } from "../../types/contact";
import { Button, Modal, buttonVariants } from "../ui";

const copy = CONTACT_PAGE_COPY.successModal;
const TITLE_ID = "request-sent-title";
const BODY_ID = "request-sent-body";

interface RequestSentModalProps {
  readonly request: RequestSentDetails;
  readonly onClose: () => void;
}

/** Confirmation shown after the request form hands its message to WhatsApp. Mounted only while open. */
export function RequestSentModal({ request, onClose }: RequestSentModalProps) {
  return (
    <Modal describedBy={BODY_ID} labelledBy={TITLE_ID} onClose={onClose} open>
      <div className="flex flex-col items-center text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand">
          <CircleCheck aria-hidden="true" className="h-7 w-7" />
        </span>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground" id={TITLE_ID}>
          {copy.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted" id={BODY_ID}>
          {copy.body}
        </p>
      </div>

      <dl className="mt-6 grid gap-3 rounded-2xl border border-border bg-background p-4 text-sm">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <dt className="text-muted">{copy.orderIdLabel}</dt>
          <dd className="font-mono font-semibold text-foreground">{request.orderId}</dd>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <dt className="text-muted">{copy.serviceLabel}</dt>
          <dd className="font-semibold text-foreground">{request.service}</dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <a
          className={cn(buttonVariants({ variant: "outline", size: "md" }))}
          href={request.whatsappHref}
          rel="noopener noreferrer"
          target="_blank"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          {copy.reopenLabel}
        </a>
        {/* Close the native dialog (not just unmount) so the browser returns focus to the submit button; its close event calls onClose. */}
        <Button data-autofocus onClick={(event) => event.currentTarget.closest("dialog")?.close()} type="button" variant="brand">
          {copy.closeLabel}
        </Button>
      </div>
    </Modal>
  );
}

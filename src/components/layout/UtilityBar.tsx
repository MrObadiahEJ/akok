import Link from "next/link";

import { groupPhoneDisplay, groupPhoneHref, groupWhatsAppHref } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Slim contact strip above the sticky header, desktop only.
 *
 * It is a contact affordance, not a second navigation: one number, one WhatsApp
 * action, one link to the contact page. Below `lg` it disappears and the number
 * stays reachable from the mobile menu and the footer.
 */
export function UtilityBar({
  contactHref,
  labels,
  className,
}: {
  contactHref: string;
  labels: { phone: string; whatsapp: string; contact: string };
  className?: string;
}) {
  return (
    <div
      data-utility-bar
      className={cn("hidden bg-ink-950 text-paper-200 lg:block", className)}
    >
      <div className="container-page flex h-11 items-center justify-between gap-6 text-xs">
        <p className="flex items-center gap-3">
          <span className="font-semibold uppercase tracking-[0.18em] text-paper-200/60">
            {labels.phone}
          </span>
          <a
            href={groupPhoneHref}
            className="font-medium text-paper-50 underline decoration-brass-500/70 decoration-1 underline-offset-4 transition-colors hover:text-brass-300"
          >
            {groupPhoneDisplay}
          </a>
        </p>
        <p className="flex items-center gap-5">
          <a
            href={groupWhatsAppHref}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 font-medium text-paper-200 transition-colors hover:text-brass-300"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brass-400" />
            {labels.whatsapp}
          </a>
          <span aria-hidden="true" className="h-4 w-px bg-paper-50/15" />
          <Link
            href={contactHref}
            className="font-medium text-paper-200 transition-colors hover:text-brass-300"
          >
            {labels.contact}
          </Link>
        </p>
      </div>
    </div>
  );
}

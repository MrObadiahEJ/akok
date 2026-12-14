import type { EnquiryCategory } from "@/content/contact";
import { mailboxes } from "@/content/site";

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  category: string;
  message: string;
  consent: boolean;
};

export type ContactField = "name" | "email" | "message" | "consent" | "category";
export type FieldErrors = Partial<Record<ContactField, string>>;

export type ValidationMessages = {
  name: string;
  email: string;
  message: string;
  consent: string;
  category: string;
};

export type DeliveryFailure = "http" | "network";

export type DeliveryResult =
  | { ok: true }
  | { ok: false; reason: DeliveryFailure };

export type Fetcher = (
  input: string,
  init?: RequestInit,
) => Promise<Response>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(
  values: ContactValues,
  messages: ValidationMessages,
): FieldErrors {
  const errors: FieldErrors = {};

  if (values.name.trim().length < 2) errors.name = messages.name;
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = messages.email;
  if (values.message.trim().length < 20) errors.message = messages.message;
  if (!values.consent) errors.consent = messages.consent;
  if (!values.category) errors.category = messages.category;

  return errors;
}

export function recipientMailbox(category: EnquiryCategory): string {
  return mailboxes[category.recipient];
}

export function buildMailtoUrl(
  values: ContactValues,
  category: EnquiryCategory,
  locale: string,
): string {
  const to = recipientMailbox(category);
  const subject = `[AKOK GROUP] ${category.label[locale === "fr" ? "fr" : "en"]} — ${values.name}`;
  const body = [
    `Name / Nom: ${values.name}`,
    `Email: ${values.email}`,
    values.phone ? `Phone / Téléphone: ${values.phone}` : null,
    `Subject / Objet: ${category.label[locale === "fr" ? "fr" : "en"]}`,
    `Language / Langue: ${locale}`,
    "",
    values.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function deliverContact(
  values: ContactValues,
  category: EnquiryCategory,
  endpoint: string,
  locale: string,
  fetcher: Fetcher = fetch,
): Promise<DeliveryResult> {
  try {
    const response = await fetcher(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...values,
        category: category.id,
        recipient: category.recipient,
        to: recipientMailbox(category),
        locale,
      }),
    });

    return response.ok ? { ok: true } : { ok: false, reason: "http" };
  } catch {
    return { ok: false, reason: "network" };
  }
}

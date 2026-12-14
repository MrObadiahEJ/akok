"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";

import { FieldError } from "@/components/forms/FieldError";
import {
  defaultCategoryId,
  enquiryCategories,
  findCategory,
} from "@/content/contact";
import {
  buildMailtoUrl,
  deliverContact,
  validateContact,
  type ContactField,
  type ContactValues,
  type DeliveryFailure,
  type Fetcher,
  type FieldErrors,
} from "@/lib/contact";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "success" | "failure";

const fieldOrder: ContactField[] = [
  "name",
  "email",
  "message",
  "consent",
  "category",
];

const inputClass =
  "min-h-11 w-full rounded-xl border border-paper-50/15 bg-paper-50/[0.06] px-4 py-3 text-sm text-paper-50 placeholder:text-paper-300/60 focus:border-brass-400 focus:outline-none focus:ring-2 focus:ring-brass-400/25";

export function ContactForm({
  locale,
  copy,
  privacyHref,
  endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || null,
  fetcher,
  openMailto = (url: string) => {
    window.location.href = url;
  },
}: {
  locale: string;
  copy: Dictionary["contact"];
  privacyHref: string;
  endpoint?: string | null;
  fetcher?: Fetcher;
  openMailto?: (url: string) => void;
}) {
  const uid = useId();
  const [values, setValues] = useState<ContactValues>({
    name: "",
    email: "",
    phone: "",
    category: defaultCategoryId,
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState<DeliveryFailure>("http");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLSelectElement>(null);

  function update<K extends keyof ContactValues>(
    field: K,
    value: ContactValues[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field as ContactField]) return current;
      const next = { ...current };
      delete next[field as ContactField];
      return next;
    });
  }

  function focusFirst(errorMap: FieldErrors) {
    const field = fieldOrder.find((candidate) => errorMap[candidate]);
    if (field === "name") nameRef.current?.focus();
    else if (field === "email") emailRef.current?.focus();
    else if (field === "message") messageRef.current?.focus();
    else if (field === "consent") consentRef.current?.focus();
    else if (field === "category") categoryRef.current?.focus();
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const category = findCategory(values.category);
    const nextErrors = validateContact(values, copy.errors);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      focusFirst(nextErrors);
      return;
    }

    if (!endpoint) {
      openMailto(buildMailtoUrl(values, category, locale));
      setStatus("success");
      return;
    }

    setStatus("sending");
    const result = await deliverContact(
      values,
      category,
      endpoint,
      locale,
      fetcher,
    );

    if (result.ok) {
      setStatus("success");
      setValues((current) => ({ ...current, message: "" }));
      return;
    }

    setFailure(result.reason);
    setStatus("failure");
  }

  const describedBy = (field: ContactField) =>
    errors[field] ? `${uid}-${field}-error` : undefined;

  const errorClass = (field: ContactField) =>
    cn(inputClass, errors[field] && "border-rust-400 bg-rust-400/10");

  const statusMessage =
    status === "success"
      ? endpoint
        ? copy.successEndpoint
        : copy.success
      : status === "failure"
        ? copy.errors[failure === "network" ? "network" : "delivery"]
        : "";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${uid}-name`}
            className="mb-1.5 block text-sm font-medium text-paper-100"
          >
            {copy.fields.name} <span aria-hidden="true">*</span>
          </label>
          <input
            ref={nameRef}
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder={copy.placeholders.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={errorClass("name")}
          />
          {errors.name ? (
            <FieldError id={`${uid}-name-error`}>{errors.name}</FieldError>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${uid}-email`}
            className="mb-1.5 block text-sm font-medium text-paper-100"
          >
            {copy.fields.email} <span aria-hidden="true">*</span>
          </label>
          <input
            ref={emailRef}
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder={copy.placeholders.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={errorClass("email")}
          />
          {errors.email ? (
            <FieldError id={`${uid}-email-error`}>{errors.email}</FieldError>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${uid}-phone`}
            className="mb-1.5 block text-sm font-medium text-paper-100"
          >
            {copy.fields.phone}
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder={copy.placeholders.phone}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-category`}
            className="mb-1.5 block text-sm font-medium text-paper-100"
          >
            {copy.fields.category} <span aria-hidden="true">*</span>
          </label>
          <select
            ref={categoryRef}
            id={`${uid}-category`}
            name="category"
            value={values.category}
            onChange={(event) => update("category", event.target.value)}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={describedBy("category")}
            className={errorClass("category") + " [&>option]:bg-paper-50 [&>option]:text-ink-900"}
          >
            {enquiryCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label[locale === "fr" ? "fr" : "en"]}
              </option>
            ))}
          </select>
          {errors.category ? (
            <FieldError id={`${uid}-category-error`}>
              {errors.category}
            </FieldError>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${uid}-message`}
          className="mb-1.5 block text-sm font-medium text-paper-100"
        >
          {copy.fields.message} <span aria-hidden="true">*</span>
        </label>
        <textarea
          ref={messageRef}
          id={`${uid}-message`}
          name="message"
          rows={6}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder={copy.placeholders.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
          className={errorClass("message")}
        />
        {errors.message ? (
          <FieldError id={`${uid}-message-error`}>{errors.message}</FieldError>
        ) : null}
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            ref={consentRef}
            id={`${uid}-consent`}
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy("consent")}
            className="mt-1 size-5 shrink-0 rounded border border-paper-50/30 accent-brass-400"
          />
          <label
            htmlFor={`${uid}-consent`}
            className="text-sm leading-relaxed text-paper-200/80"
          >
            {copy.fields.consent}{" "}
            <Link
              href={privacyHref}
              className="font-medium text-paper-50 underline decoration-brass-400 decoration-2 underline-offset-4"
            >
              {copy.privacyLink}
            </Link>
          </label>
        </div>
        {errors.consent ? (
          <FieldError id={`${uid}-consent-error`}>{errors.consent}</FieldError>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 border-t border-paper-50/10 pt-5">
        <p className="max-w-lg text-xs leading-relaxed text-paper-200/60">
          {endpoint ? copy.endpointHint : copy.mailtoHint}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-brass-500 px-7 py-3.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-brass-400 disabled:cursor-wait disabled:opacity-60"
        >
          {status === "sending" ? copy.sendingLabel : copy.submitLabel}
        </button>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={cn(
          "min-h-6 rounded-xl px-4 py-3 text-sm",
          status === "success" && "bg-forest-600/20 text-paper-100",
          status === "failure" && "bg-rust-400/15 text-rust-300",
          (status === "idle" || status === "sending") && "px-0 py-0 text-paper-200/60",
        )}
      >
        {statusMessage}
      </div>
    </form>
  );
}

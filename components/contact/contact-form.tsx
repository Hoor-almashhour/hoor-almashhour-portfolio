"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { buttonClasses } from "@/components/ui/button-link";
import {
  CONTACT_LIMITS,
  validateContact,
  type ContactField,
  type ContactFieldErrors,
  type ContactResponse,
} from "@/lib/contact/schema";
import { localizeFieldError } from "@/lib/i18n/contact-errors";
import { useI18n } from "@/lib/i18n/use-i18n";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";
type Values = Record<ContactField, string>;

const empty: Values = { name: "", email: "", message: "" };

export function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
  const { t } = useI18n();
  const errorCopy = t.form.errors;
  // Errors are stored as the schema's (English) messages and translated on render,
  // so switching language updates them instantly.
  const fieldError = (field: ContactField) => localizeFieldError(errors[field], t);
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string>("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const runValidation = (next: Values, onlyTouched: boolean) => {
    const result = validateContact(next);
    const all = result.success ? {} : result.fieldErrors;
    if (!onlyTouched) return all;
    const filtered: ContactFieldErrors = {};
    (Object.keys(all) as ContactField[]).forEach((k) => {
      if (touched[k]) filtered[k] = all[k];
    });
    return filtered;
  };

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as ContactField;
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (touched[field]) setErrors(runValidation(next, true));
  };

  const onBlur = (field: ContactField) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const result = validateContact(values);
    const message = result.success ? undefined : result.fieldErrors[field];
    setErrors((prev) => ({ ...prev, [field]: message }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const result = validateContact(values);
    if (!result.success) {
      setTouched({ name: true, email: true, message: true });
      setErrors(result.fieldErrors);
      const first = (["name", "email", "message"] as const).find((f) => result.fieldErrors[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");
    const honeypot = new FormData(e.currentTarget).get("company");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company: honeypot ?? "", startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => null)) as ContactResponse | null;

      if (res.ok && data?.ok) {
        setStatus("success");
        setValues(empty);
        setTouched({});
        setErrors({});
        return;
      }

      if (data && !data.ok && data.error === "validation" && data.fieldErrors) {
        setErrors(data.fieldErrors);
        setStatus("idle");
        return;
      }

      setServerError(data && !data.ok ? data.error : "server_error");
      setStatus("error");
    } catch {
      setServerError("network");
      setStatus("error");
    }
  };

  useEffect(() => {
    if (status === "success" || status === "error") statusRef.current?.focus();
  }, [status]);

  const submitting = status === "submitting";

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            ref={statusRef}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-lg border border-signal/40 bg-signal/[0.06] p-8 text-center outline-none"
          >
            <CircleCheck size={40} aria-hidden className="mx-auto text-signal" />
            <p className="mt-4 font-display text-2xl font-semibold text-fg">{t.form.successTitle}</p>
            <p className="mt-2 text-muted">{t.form.successBody}</p>
            <p className="mt-4 font-mono text-xs text-dim">
              <span className="text-signal">201</span> · {t.form.transmission}
            </p>
            <button type="button" onClick={() => setStatus("idle")} className={buttonClasses("secondary", "mt-6")}>
              {t.form.sendAnother}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            aria-busy={submitting}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                name="name"
                label={t.form.name}
                autoComplete="name"
                value={values.name}
                error={fieldError("name")}
                maxLength={CONTACT_LIMITS.name.max}
                onChange={onChange}
                onBlur={() => onBlur("name")}
                disabled={submitting}
              />
              <Field
                name="email"
                label={t.form.email}
                type="email"
                autoComplete="email"
                inputMode="email"
                value={values.email}
                error={fieldError("email")}
                maxLength={CONTACT_LIMITS.email.max}
                onChange={onChange}
                onBlur={() => onBlur("email")}
                disabled={submitting}
              />
            </div>
            <Field
              name="message"
              label={t.form.message}
              multiline
              value={values.message}
              error={fieldError("message")}
              maxLength={CONTACT_LIMITS.message.max}
              onChange={onChange}
              onBlur={() => onBlur("message")}
              disabled={submitting}
              counter
            />

            {/* Honeypot — invisible to people, tempting to bots. */}
            <div aria-hidden className="absolute -start-[10000px] h-px w-px overflow-hidden">
              <label>
                Company
                <input type="text" name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
              </label>
            </div>

            {status === "error" && serverError && (
              <div
                ref={statusRef}
                tabIndex={-1}
                role="alert"
                className="flex gap-3 rounded-md border border-danger/40 bg-danger/[0.07] p-4 text-sm text-fg outline-none"
              >
                <TriangleAlert size={18} aria-hidden className="mt-0.5 shrink-0 text-danger" />
                <div>
                  <p>{errorCopy[serverError] ?? errorCopy.server_error}</p>
                  {fallbackEmail && (serverError === "not_configured" || serverError === "server_error") && (
                    <p className="mt-1 text-muted">
                      {t.form.emailDirect}{" "}
                      <a href={`mailto:${fallbackEmail}`} className="text-signal underline-offset-4 hover:underline">
                        {fallbackEmail}
                      </a>
                      .
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="font-mono text-[11px] text-dim">
                <span className="text-signal">●</span> {t.form.footnote}
              </p>
              <button type="submit" disabled={submitting} className={buttonClasses("primary", "w-full sm:w-auto")}>
                {submitting ? (
                  <>
                    <LoaderCircle size={16} aria-hidden className="animate-spin" /> {t.form.sending}
                  </>
                ) : (
                  <>
                    {t.form.send} <Send size={15} aria-hidden className="rtl:-scale-x-100" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

type FieldProps = {
  name: ContactField;
  label: string;
  value: string;
  error?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "email" | "text";
  maxLength: number;
  multiline?: boolean;
  counter?: boolean;
  disabled?: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: () => void;
};

function Field({ name, label, value, error, multiline, counter, maxLength, ...rest }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    value,
    maxLength,
    // Follow the visitor's own writing direction; email addresses are always LTR.
    dir: name === "email" ? "ltr" : "auto",
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    disabled: rest.disabled,
    onChange: rest.onChange,
    onBlur: rest.onBlur,
    className: cn(
      "w-full rounded-md border bg-bg/70 px-4 py-3 light:bg-panel text-[15px] text-fg placeholder:text-dim transition-[border-color,box-shadow] outline-none",
      "focus:border-signal/70 focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-signal)_14%,transparent)] disabled:opacity-60",
      error ? "border-danger/70" : "border-line-strong hover:border-dim",
    ),
  };

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={id} className="font-mono text-xs tracking-wider text-muted uppercase">
          <span className="text-signal">$</span> {label}
          <span aria-hidden className="text-dim"> *</span>
        </label>
        {counter && (
          <span className={cn("font-mono text-[11px]", value.length > maxLength * 0.9 ? "text-amber" : "text-dim")}>
            {value.length}/{maxLength}
          </span>
        )}
      </div>
      {multiline ? (
        <textarea {...shared} rows={6} className={cn(shared.className, "resize-y min-h-36")} />
      ) : (
        <input {...shared} type={rest.type ?? "text"} autoComplete={rest.autoComplete} inputMode={rest.inputMode} />
      )}
      {error && (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 text-sm text-danger">
          <TriangleAlert size={13} aria-hidden /> {error}
        </p>
      )}
    </div>
  );
}

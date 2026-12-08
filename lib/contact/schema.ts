import { z } from "zod";

/**
 * Shared contact-form contract. Used by the client for instant feedback
 * and by the server as the source of truth.
 */
export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  message: { min: 10, max: 2000 },
} as const;

/** Submissions faster than this after the form renders are treated as bots. */
export const MIN_FILL_MS = 2500;

// Strip ASCII control characters except tab/newline/carriage return.
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const clean = (value: string) => value.replace(CONTROL_CHARS, "").trim();

export const contactSchema = z.object({
  name: z
    .string({ error: "Please enter your name." })
    .transform(clean)
    .pipe(
      z
        .string()
        .min(CONTACT_LIMITS.name.min, `Name must be at least ${CONTACT_LIMITS.name.min} characters.`)
        .max(CONTACT_LIMITS.name.max, `Name must be at most ${CONTACT_LIMITS.name.max} characters.`),
    ),
  email: z
    .string({ error: "Please enter your email." })
    .transform(clean)
    .pipe(
      z
        .email("Please enter a valid email address.")
        .max(CONTACT_LIMITS.email.max, "Email address is too long."),
    ),
  message: z
    .string({ error: "Please enter a message." })
    .transform(clean)
    .pipe(
      z
        .string()
        .min(
          CONTACT_LIMITS.message.min,
          `Message must be at least ${CONTACT_LIMITS.message.min} characters.`,
        )
        .max(
          CONTACT_LIMITS.message.max,
          `Message must be at most ${CONTACT_LIMITS.message.max} characters.`,
        ),
    ),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactMessage = z.output<typeof contactSchema>;
export type ContactField = keyof ContactMessage;
export type ContactFieldErrors = Partial<Record<ContactField, string>>;

/** Validate and return the first error per field (or the cleaned data). */
export function validateContact(
  raw: unknown,
):
  | { success: true; data: ContactMessage }
  | { success: false; fieldErrors: ContactFieldErrors } {
  const result = contactSchema.safeParse(raw);
  if (result.success) return { success: true, data: result.data };

  const fieldErrors: ContactFieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (
      (field === "name" || field === "email" || field === "message") &&
      !fieldErrors[field]
    ) {
      fieldErrors[field] = issue.message;
    }
  }
  return { success: false, fieldErrors };
}

/** Shape of the JSON the API returns. */
export type ContactResponse =
  | { ok: true }
  | {
      ok: false;
      error:
        | "validation"
        | "rate_limited"
        | "not_configured"
        | "bad_request"
        | "forbidden"
        | "server_error";
      fieldErrors?: ContactFieldErrors;
    };

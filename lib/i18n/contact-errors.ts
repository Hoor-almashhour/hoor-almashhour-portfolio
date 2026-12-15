import { CONTACT_LIMITS } from "@/lib/contact/schema";
import { messages, type Messages } from "./messages";

/**
 * Translate a field error produced by the shared contact schema (which the
 * server also uses, in English). Messages are matched against the English
 * copy — kept identical to lib/contact/schema.ts and checked by a unit test.
 * Anything unrecognised is shown as-is rather than hidden.
 */
export function localizeFieldError(message: string | undefined, m: Messages): string | undefined {
  if (!message) return message;
  const en = messages.en.form.fieldErrors;
  const tr = m.form.fieldErrors;
  const { name, message: body } = CONTACT_LIMITS;

  const pairs: Array<[string, string]> = [
    [en.nameRequired, tr.nameRequired],
    [en.nameMin(name.min), tr.nameMin(name.min)],
    [en.nameMax(name.max), tr.nameMax(name.max)],
    [en.emailRequired, tr.emailRequired],
    [en.emailInvalid, tr.emailInvalid],
    [en.emailTooLong, tr.emailTooLong],
    [en.messageRequired, tr.messageRequired],
    [en.messageMin(body.min), tr.messageMin(body.min)],
    [en.messageMax(body.max), tr.messageMax(body.max)],
  ];
  return pairs.find(([english]) => english === message)?.[1] ?? message;
}

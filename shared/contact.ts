// Contact form contract shared by the browser form and the API function.
export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactMessage, string>>;

export const CONTACT_LIMITS = { name: 100, email: 254, phone: 20, message: 4000 } as const;

const EMAIL_PATTERN = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;
const PHONE_PATTERN = /^[0-9+()\-\s]*$/;

const text = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');

export function parseContact(input: unknown): { value: ContactMessage; errors: ContactErrors } {
  const source = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>;
  const value: ContactMessage = {
    // Single-line fields: strip line breaks so they can't alter email headers.
    name: text(source.name).replace(/[\r\n]+/g, ' '),
    email: text(source.email),
    phone: text(source.phone),
    message: text(source.message),
  };
  const errors: ContactErrors = {};

  if (!value.name) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(value.email)) errors.email = 'Please enter a valid email address.';
  if (!PHONE_PATTERN.test(value.phone)) errors.phone = 'Please use digits, spaces, +, - or brackets only.';
  if (!value.message) errors.message = 'Please tell us how we can help.';

  for (const field of Object.keys(CONTACT_LIMITS) as (keyof ContactMessage)[]) {
    if (value[field].length > CONTACT_LIMITS[field]) {
      errors[field] = `Please keep this under ${CONTACT_LIMITS[field]} characters.`;
    }
  }
  return { value, errors };
}

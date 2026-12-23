import { parseContact } from '../../shared/contact.js';
import type { EmailSender } from './emailSender.js';

const MAX_BODY_BYTES = 20_000;

const reply = (status: number, body: object) => Response.json(body, { status });

export async function handleContact(request: Request, sender: EmailSender | null): Promise<Response> {
  // Requiring JSON means other websites can't post here with a plain HTML form.
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return reply(415, { error: 'Unsupported content type.' });
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return reply(413, { error: 'Message is too large.' });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, { error: 'Invalid request.' });
  }

  // Honeypot: people never see this field, so a value means a bot. Pretend it worked.
  if ((body as { company?: unknown } | null)?.company) return reply(200, { ok: true });

  const { value, errors } = parseContact(body);
  if (Object.keys(errors).length > 0) {
    return reply(400, { error: 'Please check the form.', fields: errors });
  }

  if (!sender) {
    console.error('Contact form: RESEND_API_KEY is not set.');
    return reply(503, { error: 'The contact form is not available right now.' });
  }

  try {
    await sender.send({
      subject: `Website enquiry from ${value.name}`,
      replyTo: value.email,
      text: `Name: ${value.name}\nEmail: ${value.email}\nPhone: ${value.phone || '-'}\n\n${value.message}`,
    });
  } catch (error) {
    // Log the reason only, never the visitor's details.
    console.error('Contact form: send failed.', error instanceof Error ? error.message : error);
    return reply(502, { error: 'We could not send your message.' });
  }
  return reply(200, { ok: true });
}

// Vercel function: POST /api/contact
import { handleContact } from './_lib/handleContact.js';
import { createResendSender } from './_lib/resendSender.js';

export function POST(request: Request): Promise<Response> {
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  const sender = RESEND_API_KEY
    ? createResendSender({
        apiKey: RESEND_API_KEY,
        to: CONTACT_TO || 'info@innosyntaxsolutions.com',
        from: CONTACT_FROM || 'Innosyntax Website <onboarding@resend.dev>',
      })
    : null;
  return handleContact(request, sender);
}

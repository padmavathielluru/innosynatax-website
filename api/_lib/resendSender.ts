import type { Email, EmailSender } from './emailSender.js';

interface ResendConfig {
  apiKey: string;
  from: string;
  to: string;
}

export function createResendSender(config: ResendConfig, fetchFn: typeof fetch = fetch): EmailSender {
  return {
    async send({ subject, text, replyTo }: Email) {
      const response = await fetchFn('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ from: config.from, to: [config.to], reply_to: replyTo, subject, text }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) throw new Error(`Resend responded with status ${response.status}`);
    },
  };
}

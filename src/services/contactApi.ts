import type { ContactMessage } from '../../shared/contact';

export async function sendContactMessage(message: ContactMessage & { company: string }): Promise<void> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Contact request failed with status ${response.status}`);
}

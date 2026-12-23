import { describe, expect, it, vi } from 'vitest';
import { handleContact } from '../api/_lib/handleContact';
import { createResendSender } from '../api/_lib/resendSender';
import { parseContact } from '../shared/contact';

const valid = { name: 'Asha', email: 'asha@example.com', phone: '+91 90000 00000', message: 'Hello' };

const post = (body: unknown, type = 'application/json') =>
  new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'content-type': type },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

const fakeSender = () => ({ send: vi.fn().mockResolvedValue(undefined) });

describe('parseContact', () => {
  it('accepts a valid message, with phone optional', () => {
    expect(parseContact({ ...valid, phone: '' }).errors).toEqual({});
  });
  it('reports every missing required field', () => {
    expect(Object.keys(parseContact(null).errors)).toEqual(['name', 'email', 'message']);
  });
  it('rejects bad email, bad phone and over-long text', () => {
    const { errors } = parseContact({ ...valid, email: 'a@b', phone: 'call me', message: 'x'.repeat(4001) });
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'phone']);
  });
  it('removes line breaks from the name', () => {
    expect(parseContact({ ...valid, name: 'A\r\nBcc: x@y.com' }).value.name).toBe('A Bcc: x@y.com');
  });
});

describe('handleContact', () => {
  it('sends the email with the visitor as reply-to', async () => {
    const sender = fakeSender();
    const response = await handleContact(post(valid), sender);
    expect(response.status).toBe(200);
    expect(sender.send).toHaveBeenCalledWith(expect.objectContaining({ replyTo: valid.email }));
  });
  it.each([
    ['wrong content type', post(valid, 'text/plain'), 415],
    ['broken JSON', post('{'), 400],
    ['invalid fields', post({}), 400],
    ['oversized body', post('x'.repeat(20_001)), 413],
  ])('rejects %s', async (_, request, status) => {
    const sender = fakeSender();
    expect((await handleContact(request, sender)).status).toBe(status);
    expect(sender.send).not.toHaveBeenCalled();
  });
  it('silently drops honeypot submissions', async () => {
    const sender = fakeSender();
    expect((await handleContact(post({ ...valid, company: 'bot' }), sender)).status).toBe(200);
    expect(sender.send).not.toHaveBeenCalled();
  });
  it('reports when email is not configured', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect((await handleContact(post(valid), null)).status).toBe(503);
  });
  it('does not leak provider errors', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const response = await handleContact(post(valid), { send: vi.fn().mockRejectedValue(new Error('secret detail')) });
    expect(response.status).toBe(502);
    expect(await response.text()).not.toContain('secret');
  });
});

describe('createResendSender', () => {
  const config = { apiKey: 'test-key', from: 'from@example.com', to: 'to@example.com' };
  const email = { subject: 's', text: 't', replyTo: 'r@example.com' };

  it('calls Resend with the configured recipient', async () => {
    const fetchFn = vi.fn().mockResolvedValue(new Response('{}'));
    await createResendSender(config, fetchFn).send(email);
    expect(JSON.parse(fetchFn.mock.calls[0][1].body)).toMatchObject({ to: ['to@example.com'], reply_to: 'r@example.com' });
  });
  it('throws when Resend rejects the request', async () => {
    const fetchFn = vi.fn().mockResolvedValue(new Response('', { status: 403 }));
    await expect(createResendSender(config, fetchFn).send(email)).rejects.toThrow('403');
  });
});

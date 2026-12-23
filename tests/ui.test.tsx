// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ContactUs from '../src/components/ContactUs';
import Products from '../src/components/Products';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const fill = async () => {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Your Name'), 'Asha');
  await user.type(screen.getByLabelText('Your Email'), 'asha@example.com');
  await user.type(screen.getByLabelText('How can we help you?'), 'Hello');
  await user.click(screen.getByRole('button', { name: 'Send' }));
};

describe('ContactUs', () => {
  it('posts the message and clears the form', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}'));
    vi.stubGlobal('fetch', fetchMock);
    render(<ContactUs />);
    await fill();
    expect(await screen.findByText(/has been sent/)).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledWith('/api/contact', expect.objectContaining({ method: 'POST' }));
    expect((screen.getByLabelText('Your Name') as HTMLInputElement).value).toBe('');
  });
  it('keeps the input and shows an email fallback on failure', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 502 })));
    render(<ContactUs />);
    await fill();
    expect(await screen.findByText(/was not sent/)).toBeTruthy();
    expect((screen.getByLabelText('Your Name') as HTMLInputElement).value).toBe('Asha');
  });
  it('does not call the server when fields are invalid', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    render(<ContactUs />);
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(screen.getByText('Please enter your name.')).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe('Products', () => {
  it('lists the three products', () => {
    render(<Products />);
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'MedVeda', 'Software Marketplace', 'Style Garden',
    ]);
  });
  it('links MedVeda to its website', () => {
    render(<Products />);
    expect(screen.getByRole('link', { name: 'Visit MedVeda' }).getAttribute('href')).toBe('https://medvedawellness.com');
  });
  it.each([
    ['Visit Software Marketplace', 'https://marketplace.innosyntaxsolutions.com'],
    ['Visit Style Garden', 'https://stylegarden.innosyntaxsolutions.com'],
  ])('%s points to its subdomain', (name, href) => {
    render(<Products />);
    expect(screen.getByRole('link', { name }).getAttribute('href')).toBe(href);
  });
  it('shows four points per product and the MedVeda emergency care note', () => {
    render(<Products />);
    expect(screen.getAllByRole('listitem').filter((li) => li.closest('ul ul'))).toHaveLength(12);
    expect(screen.getByText(/does not replace emergency care/)).toBeTruthy();
  });
});

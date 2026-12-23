import React, { useState } from 'react';
import { CONTACT_LIMITS, parseContact, type ContactErrors, type ContactMessage } from '../../shared/contact';
import { sendContactMessage } from '../services/contactApi';
import "./ContactUs.css";

const EMPTY_FORM = { name: '', phone: '', email: '', message: '', company: '' };
const FALLBACK_EMAIL = 'info@innosyntaxsolutions.com';
const INPUT_CLASS = 'input text-base w-full px-3 py-3 bg-gray-800 text-white rounded-lg border border-transparent focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const ContactUs: React.FC = () => {
    const [form, setForm] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState<ContactErrors>({});
    const [status, setStatus] = useState<Status>('idle');

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        const found = parseContact(form).errors;
        setErrors(found);
        if (Object.keys(found).length > 0) {
            setStatus('idle');
            return;
        }
        setStatus('sending');
        try {
            await sendContactMessage(form);
            setForm(EMPTY_FORM);
            setStatus('sent');
        } catch {
            // Keep what was typed so the visitor can retry.
            setStatus('failed');
        }
    };

    const fieldProps = (field: keyof ContactMessage) => ({
        name: field,
        value: form[field],
        onChange: handleChange,
        maxLength: CONTACT_LIMITS[field],
        'aria-invalid': Boolean(errors[field]),
        'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    });

    const fieldError = (field: keyof ContactMessage) =>
        errors[field] && (
            <p id={`contact-${field}-error`} className="text-xs text-red-400">{errors[field]}</p>
        );

    return(
        <div className="container flex flex-col lg:flex-row items-stretch lg:items-center justify-center py-10 sm:py-14 md:py-16 lg:min-h-0 gap-8 md:gap-12 lg:gap-16 xl:gap-24 px-4 sm:px-6 w-full max-w-7xl mx-auto box-border">
            <div className='contact-text text-white w-full max-w-[374px] lg:max-w-[400px] shrink-0 mx-auto lg:mx-0 text-center lg:text-left'>
                <h1 className='heading text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 leading-tight'>
                   <span className="block">Let&apos;s <span className='highlight text-blue-500'>Connect!</span></span>
                    <span className="block mt-1">We&apos;re Just a Click Away</span>
                </h1>
                <p className="description text-sm sm:text-base mt-4 text-gray-400 leading-relaxed">
                We&apos;re ready to help you navigate the digital 
                landscape. Whether you have a question, need
                support, or are interested in exploring our services,
                we&apos;d love to hear from you!
                </p>
            </div>
            <div className='contact-form w-full max-w-[620px] min-h-0 border border-gray-500 rounded-2xl p-5 sm:p-6 md:p-8 bg-gray-900 box-border mx-auto lg:mx-0'>
                <h2 className='form-title text-blue-400 text-lg sm:text-xl font-semibold text-center'>Get in Touch</h2>
                <p className='form-subtitle mt-2 text-gray-400 text-xs sm:text-sm text-center'>We&apos;re available 24/7</p>

                <form className='form mt-6 sm:mt-8 space-y-3 sm:space-y-4' onSubmit={handleSubmit} noValidate>
                    <input
                      type="text"
                      placeholder="Your Name"
                      aria-label="Your Name"
                      autoComplete="name"
                      className={`${INPUT_CLASS} min-h-[48px]`}
                      {...fieldProps('name')}
                    />
                    {fieldError('name')}
                    <input
                      type="tel"
                      placeholder="Your Contact Number"
                      aria-label="Your Contact Number"
                      autoComplete="tel"
                      className={`${INPUT_CLASS} min-h-[48px]`}
                      {...fieldProps('phone')}
                    />
                    {fieldError('phone')}
                    <input
                      type="email"
                      placeholder="Your Email"
                      aria-label="Your Email"
                      autoComplete="email"
                      className={`${INPUT_CLASS} min-h-[48px]`}
                      {...fieldProps('email')}
                    />
                    {fieldError('email')}
                    <textarea
                      placeholder="How can we help you?"
                      aria-label="How can we help you?"
                      className={`${INPUT_CLASS} min-h-[120px] resize-y`}
                      rows={4}
                      {...fieldProps('message')}
                    />
                    {fieldError('message')}

                    {/* Honeypot: hidden from people, filled in by simple bots. */}
                    <input type="text" name="company" value={form.company} onChange={handleChange}
                      tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                    <button type="submit" disabled={status === 'sending'} className='submit-button w-full sm:w-[200px] min-h-[48px] h-12 sm:h-[45px] mx-auto lg:mx-0 px-6 rounded-xl bg-blue-500 hover:bg-blue-600 active:bg-blue-700 disabled:opacity-60 text-white font-semibold flex items-center justify-center touch-manipulation'>
                        {status === 'sending' ? 'Sending…' : 'Send'}
                    </button>

                    <p role="status" className="text-sm text-center lg:text-left">
                        {status === 'sent' && <span className="text-green-400">Thank you. Your message has been sent.</span>}
                        {status === 'failed' && (
                            <span className="text-red-400">
                                Your message was not sent. Please try again or email{' '}
                                <a href={`mailto:${FALLBACK_EMAIL}`} className="underline">{FALLBACK_EMAIL}</a>.
                            </span>
                        )}
                    </p>
                </form>
            </div>
        </div>
    );
};
export default ContactUs;

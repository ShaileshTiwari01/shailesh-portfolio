import React, { useState } from 'react';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { contactData } from '../data/portfolioData.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a short subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a brief message (at least 10 characters).';
    }
    return next;
  };

  const buildWhatsappUrl = () => {
    const text = [
      'Hi Shailesh,',
      '',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Subject: ${form.subject.trim()}`,
      '',
      `Message: ${form.message.trim()}`,
    ].join('\n');

    return `https://wa.me/${contactData.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setStatus('');
    setLastWhatsappUrl('');
    if (Object.keys(nextErrors).length) return;

    const whatsappUrl = buildWhatsappUrl();
    setLastWhatsappUrl(whatsappUrl);

    const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (popup) {
      setStatus(
        'WhatsApp is opening in a new tab with your message pre-filled. Just hit Send in WhatsApp!'
      );
    } else {
      setStatus(
        'Your browser blocked the automatic WhatsApp tab. Click "Open WhatsApp" below to send your pre-filled message.'
      );
    }
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section-card">
      <div className="section-header">
        <span className="section-eyebrow">Contact</span>
        <h2 className="heading-section">{contactData.heading}</h2>
        <p className="body-muted">{contactData.subtitle}</p>
      </div>

      <div className="contact-grid">
        <div className="dashed-card contact-card">
          <div className="contact-icon-box" aria-hidden="true">
            <Phone size={20} strokeWidth={2.2} />
          </div>
          <h3 className="card-title">Call / WhatsApp</h3>
          <a href={`tel:${contactData.phoneHref}`} className="body-muted">
            {contactData.phone}
          </a>
          <a
            href={`https://wa.me/${contactData.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.86rem',
              fontWeight: 600,
              color: 'var(--main-text)',
              marginTop: 2,
            }}
          >
            <MessageCircle size={15} aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>

        <div className="dashed-card contact-card">
          <div className="contact-icon-box" aria-hidden="true">
            <Mail size={20} strokeWidth={2.2} />
          </div>
          <h3 className="card-title">Email</h3>
          <a href={`mailto:${contactData.email}`} className="body-muted">
            {contactData.email}
          </a>
        </div>

        <div className="dashed-card contact-card">
          <div className="contact-icon-box" aria-hidden="true">
            <MapPin size={20} strokeWidth={2.2} />
          </div>
          <h3 className="card-title">Location</h3>
          <p className="body-muted">{contactData.location}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="contact-form-grid">
          <div className="floating-field">
            <label htmlFor="contact-name">Name *</label>
            <input
              id="contact-name"
              type="text"
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              required
            />
            {errors.name && (
              <p id="contact-name-error" className="form-error">
                {errors.name}
              </p>
            )}
          </div>

          <div className="floating-field">
            <label htmlFor="contact-email">Email *</label>
            <input
              id="contact-email"
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              required
            />
            {errors.email && (
              <p id="contact-email-error" className="form-error">
                {errors.email}
              </p>
            )}
          </div>

          <div className="floating-field contact-form-full">
            <label htmlFor="contact-subject">Subject *</label>
            <input
              id="contact-subject"
              type="text"
              placeholder="Product idea, collaboration, or opportunity"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              required
            />
            {errors.subject && (
              <p id="contact-subject-error" className="form-error">
                {errors.subject}
              </p>
            )}
          </div>

          <div className="floating-field contact-form-full">
            <label htmlFor="contact-message">Message *</label>
            <textarea
              id="contact-message"
              rows={5}
              placeholder="Write your message..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              required
            />
            {errors.message && (
              <p id="contact-message-error" className="form-error">
                {errors.message}
              </p>
            )}
          </div>
        </div>

        <div className="hero-cta-row" style={{ marginTop: 22 }}>
          <button type="submit" className="arya-btn arya-btn-primary">
            <Send size={17} strokeWidth={2.3} aria-hidden="true" />
            Send on WhatsApp
          </button>

          <a
            href={`mailto:${contactData.email}`}
            className="arya-btn"
          >
            <Mail size={17} strokeWidth={2.2} aria-hidden="true" />
            Send via Email
          </a>
        </div>

        {status && (
          <div className="form-status" role="status">
            <p>{status}</p>
            {lastWhatsappUrl && (
              <a
                href={lastWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  marginTop: 10,
                  fontWeight: 700,
                  textDecoration: 'underline',
                }}
              >
                Open WhatsApp
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </form>
    </section>
  );
}

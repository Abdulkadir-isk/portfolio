import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolio';
import { useLanguage } from '../../i18n/useLanguage';
import './Contact.css';

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!portfolioData.email) return;

    const trimmedName = senderName.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    const finalSubject =
      trimmedSubject ||
      (trimmedName
        ? t.contact.form.defaultSubjectTemplate.replace('{name}', trimmedName)
        : t.contact.form.defaultSubjectFallback);

    const bodyLines: string[] = [];
    if (trimmedName) {
      bodyLines.push(`${t.contact.form.nameLabel}: ${trimmedName}`);
    }
    if (trimmedMessage) {
      bodyLines.push(trimmedMessage);
    }

    const queryParts: string[] = [];
    if (finalSubject) {
      queryParts.push(`subject=${encodeURIComponent(finalSubject)}`);
    }
    if (bodyLines.length > 0) {
      queryParts.push(`body=${encodeURIComponent(bodyLines.join('\n\n'))}`);
    }

    const mailtoHref =
      queryParts.length > 0
        ? `mailto:${portfolioData.email}?${queryParts.join('&')}`
        : `mailto:${portfolioData.email}`;

    window.location.href = mailtoHref;
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-card">
          {/* Top Heading Row */}
          <div className="contact-header-row" data-reveal-step="1">
            <div className="contact-heading-group">
              <h2 id="contact-heading" className="contact-title">
                {t.contact.heading}
              </h2>
              <p className="contact-description">{t.contact.description}</p>
            </div>

            <div className="contact-direct-links">
              {portfolioData.linkedinUrl && (
                <a
                  href={portfolioData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-btn contact-btn-secondary"
                  aria-label={t.contact.linkedinButton}
                >
                  <svg
                    className="contact-btn-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6 9H2V21H6V9Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>{t.contact.linkedinShort}</span>
                  <span className="contact-arrow" aria-hidden="true">↗</span>
                </a>
              )}

              {portfolioData.githubUrl && (
                <a
                  href={portfolioData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-btn contact-btn-secondary"
                  aria-label={t.contact.githubButton}
                >
                  <svg
                    className="contact-btn-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M9 19C4 20.5 4 16.5 2 16M16 22V18.13C16.0375 17.6532 15.9731 17.1738 15.811 16.7238C15.6489 16.2738 15.3929 15.8634 15.06 15.52C18.2 15.17 21.5 13.98 21.5 8.52C21.4997 7.12383 20.9627 5.7812 20 4.77C20.4559 3.54851 20.4236 2.19835 19.91 0.999999C19.91 0.999999 18.73 0.649999 16 2.48C13.708 1.85882 11.292 1.85882 9 2.48C6.27 0.649999 5.09 0.999999 5.09 0.999999C4.57638 2.19835 4.54414 3.54851 5 4.77C4.03013 5.7887 3.49252 7.14346 3.5 8.55C3.5 13.97 6.8 15.16 9.94 15.55C9.611 15.89 9.35726 16.2954 9.19531 16.7399C9.03335 17.1844 8.96696 17.6579 9 18.13V22"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{t.contact.githubShort}</span>
                  <span className="contact-arrow" aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>

          {/* Single-Row Compact Contact Form */}
          <form className="contact-form-row" data-reveal-step="2" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="contact-sender-name" className="contact-sr-only">
                {t.contact.form.nameLabel}
              </label>
              <input
                id="contact-sender-name"
                type="text"
                name="name"
                autoComplete="name"
                className="contact-input"
                placeholder={t.contact.form.namePlaceholder}
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject" className="contact-sr-only">
                {t.contact.form.subjectLabel}
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                className="contact-input"
                placeholder={t.contact.form.subjectPlaceholder}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="contact-field contact-field-message">
              <label htmlFor="contact-message" className="contact-sr-only">
                {t.contact.form.messageLabel}
              </label>
              <input
                id="contact-message"
                type="text"
                name="message"
                required
                className="contact-input"
                placeholder={t.contact.form.messagePlaceholder}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit" className="contact-btn contact-btn-submit">
              <svg
                className="contact-btn-icon"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M22 2L11 13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 2L15 22L11 13L2 9L22 2Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{t.contact.form.submitButton}</span>
            </button>
          </form>

          {/* Compact Footer Meta Row: Helper note + Direct mailto & Copyable Email */}
          <div className="contact-meta-row" data-reveal-step="3">
            <p className="contact-helper-note">{t.contact.form.helperNote}</p>

            {portfolioData.email && (
              <div className="contact-email-inline">
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="contact-direct-mailto"
                  aria-label={t.contact.emailButton}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M22 6L12 13L2 6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{t.contact.emailButton}</span>
                </a>
                <span className="contact-email-text" title={portfolioData.email}>
                  {portfolioData.email}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

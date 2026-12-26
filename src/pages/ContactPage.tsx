import { FormEvent, useState } from 'react';
import { useGsapAnimations } from '../hooks/useGsapAnimations';
import { PageShell } from '../components/PageShell';

export function ContactPage() {
  useGsapAnimations('contact');

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    // Silent honeypot protection
    if (honeypot.trim() !== '') {
      setStatus('success');
      return;
    }

    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      setErrorMessage('Please fill in your name and email address.');
      setStatus('error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    setSubmitting(true);
    setStatus('idle');
    window.setTimeout(() => {
      setSubmitting(false);
      setStatus('success');
    }, 350);
  };

  return (
    <PageShell
      title="Contact — Eats nRoots"
      description="Get in touch with Eats nRoots for questions about orders, bulk corporate gifting, retail distribution, or monthly snack subscriptions."
      navVariant="light"
    >
      <section className="section contact-us-hero">
        <div className="w-layout-blockcontainer container contact-hero w-container">
          <div className="hero-card all-services-hero">
            <div className="text-box-04 center-aligned">
              <h1 className="h1-heading-main">Contact us</h1>
            </div>

            <div className="contact-content-wrapper _100-width">
              <div className="contact-form-block w-form">
                {status === 'success' ? (
                  <div className="success-message w-form-done ss-show" role="status">
                    <div className="success-text-block general">
                      Thank you! Your submission has been received!
                    </div>
                  </div>
                ) : (
                  <form className="contact-form" onSubmit={handleSubmit} noValidate>
                    {/* Hidden anti-spam honeypot */}
                    <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
                      <label htmlFor="company-website">Website</label>
                      <input
                        id="company-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div className="form-input-wrapper first-name-last-name">
                      <div className="first-name">
                        <label htmlFor="First-Name" className="form-label">
                          First Name
                        </label>
                        <input
                          id="First-Name"
                          className="form-field w-input"
                          maxLength={256}
                          name="First-Name"
                          placeholder="First name"
                          type="text"
                          autoComplete="given-name"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                        />
                      </div>
                      <div className="last-name">
                        <label htmlFor="Last-Name" className="form-label">
                          Last Name
                        </label>
                        <input
                          id="Last-Name"
                          className="form-field w-input"
                          maxLength={256}
                          name="Last-Name"
                          placeholder="Last name"
                          type="text"
                          autoComplete="family-name"
                          required
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-input-wrapper">
                      <div className="form-email">
                        <label htmlFor="Email" className="form-label">
                          E-mail
                        </label>
                        <input
                          id="Email"
                          className="form-field email w-input"
                          maxLength={256}
                          name="Email"
                          placeholder="Enter your email"
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-input-wrapper">
                      <div className="form-brief">
                        <label htmlFor="Message" className="form-label">
                          Message
                        </label>
                        <textarea
                          id="Message"
                          name="Message"
                          maxLength={5000}
                          placeholder="Enter your message"
                          className="form-field message-input contact-us-04 w-input"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="form-submit-button w-button"
                    >
                      {submitting ? 'Please wait...' : 'Submit'}
                    </button>
                  </form>
                )}

                {status === 'error' && (
                  <div className="error-message w-form-fail ss-show" role="alert">
                    <div className="success-text-block">
                      {errorMessage || 'Oops! Something went wrong while submitting the form.'}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

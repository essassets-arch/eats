import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export function ProtectedPage() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = 'Protected Page — Eats nRoots';
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(false);
    window.setTimeout(() => {
      setSubmitting(false);
      setError(true);
    }, 300);
  };

  return (
    <main className="utility-page-wrap">
      <div className="utility-page-content w-password-page w-form">
        <form
          onSubmit={handleSubmit}
          name="email-form"
          className="utility-page-form w-password-page"
          noValidate
        >
          <h1 className="h1-heading-main password">Protected Page</h1>
          <div className="password-form-wrapper general-container">
            <label htmlFor="pass" className="w-password-page">
              Password
            </label>
            <div className="ss-password-field-wrap">
              <input
                id="pass"
                className="utility-input w-password-page w-input"
                autoFocus
                maxLength={256}
                name="pass"
                placeholder="Enter your password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(false);
                }}
              />
              <button
                type="button"
                className="ss-password-toggle"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="button utility w-password-page w-button"
            >
              {submitting ? 'Please wait...' : 'Submit'}
            </button>
          </div>

          {error && (
            <div className="w-password-page w-form-fail ss-show" role="alert">
              <div>Incorrect password. Please try again.</div>
            </div>
          )}

          <div style={{ marginTop: '1.25rem' }}>
            <Link to="/" className="admin-text-link green">
              ← Return to Home
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}

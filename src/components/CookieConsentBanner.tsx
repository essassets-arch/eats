import { useState } from 'react';
import { Link } from 'react-router-dom';

const CONSENT_KEY = 'stone_sip_cookie_consent_v1';

interface CookiePrefs {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  savedAt: string;
}

function readStoredConsent(): CookiePrefs | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CookiePrefs;
  } catch {
    return null;
  }
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(() => readStoredConsent() === null);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  if (!visible) return null;

  const saveConsent = (nextAnalytics: boolean, nextMarketing: boolean) => {
    const payload: CookiePrefs = {
      essential: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      savedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage failures
    }
    setVisible(false);
  };

  return (
    <aside
      role="dialog"
      aria-label="Cookie preferences"
      className="ss-cookie-banner"
    >
      <h2 className="ss-cookie-title">Cookies &amp; Privacy</h2>
      <p className="ss-cookie-text">
        We use essential cookies to keep your shopping bag working smoothly. You can choose whether
        to allow optional site performance or promotional cookies. See our{' '}
        <Link to="/privacy">Privacy Policy</Link> and <Link to="/terms">Terms</Link>.
      </p>

      {showPrefs && (
        <div className="ss-cookie-prefs">
          <div className="ss-cookie-toggle-row">
            <span>Essential cart &amp; site cookies</span>
            <strong>Always on</strong>
          </div>
          <label className="ss-cookie-toggle-row">
            <span>Analytics &amp; site performance</span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
            />
          </label>
          <label className="ss-cookie-toggle-row">
            <span>Seasonal flavor updates &amp; offers</span>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
            />
          </label>
        </div>
      )}

      <div className="ss-cookie-actions">
        <button
          type="button"
          className="ss-cookie-btn ss-cookie-btn-primary"
          onClick={() => saveConsent(true, true)}
        >
          Accept All
        </button>
        <button
          type="button"
          className="ss-cookie-btn ss-cookie-btn-secondary"
          onClick={() => saveConsent(false, false)}
        >
          Essential Only
        </button>
        {showPrefs ? (
          <button
            type="button"
            className="ss-cookie-btn ss-cookie-btn-secondary"
            onClick={() => saveConsent(analytics, marketing)}
          >
            Save Choices
          </button>
        ) : (
          <button
            type="button"
            className="ss-cookie-btn ss-cookie-btn-secondary"
            onClick={() => setShowPrefs(true)}
          >
            Manage Preferences
          </button>
        )}
      </div>
    </aside>
  );
}

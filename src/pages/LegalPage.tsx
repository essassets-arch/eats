import { PageShell } from '../components/PageShell';

export function PrivacyPage() {
  return (
    <PageShell
      title="Privacy Policy — Eats nRoots"
      description="How Eats nRoots collects, uses, and safeguards your information."
    >
      <section className="section admin-hero">
        <div className="w-layout-blockcontainer container admin-sub-hero style w-container">
          <div className="text-box-container center-aligned auto">
            <div className="text-box">
              <h1 className="h1-heading-main admin">Privacy Policy</h1>
              <div className="text-box _33rem auto">
                <p className="paragraph no-margin">
                  Your privacy matters. Here is how Eats nRoots handles your information when you
                  browse or place an order.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section">
        <div className="admin-body-container">
          <div className="admin-info-wrapper">
            <div className="admin-content-wrapper">
              <div className="admin-text-box">
                <h2 className="admins-sub-page-h2-heading admin smaller">What We Collect</h2>
                <p className="admin-paragraph">
                  When you send us a message through our Contact page, we collect only the name,
                  email address, and message you enter so we can reply to your inquiry. Shopping bag
                  items and cookie preferences are stored locally in your browser.
                </p>
              </div>
            </div>
            <div className="admin-content-wrapper">
              <div className="admin-text-box">
                <h2 className="admins-sub-page-h2-heading admin smaller">Cookies &amp; Choices</h2>
                <p className="admin-paragraph">
                  Essential storage keeps your shopping bag working across pages. Optional analytics
                  or promotional cookies remain off unless you explicitly opt in from the privacy
                  banner.
                </p>
              </div>
            </div>
            <div className="admin-content-wrapper">
              <div className="admin-text-box">
                <h2 className="admins-sub-page-h2-heading admin smaller">Your Rights</h2>
                <p className="admin-paragraph">
                  In line with India DPDP guidelines, you may request access to, correction of, or
                  deletion of your personal details at any time via our Contact page.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export function TermsPage() {
  return (
    <PageShell
      title="Terms & Conditions — Eats nRoots"
      description="Terms, freshness guidelines, and delivery policies for Eats nRoots."
    >
      <section className="section admin-hero">
        <div className="w-layout-blockcontainer container admin-sub-hero style w-container">
          <div className="text-box-container center-aligned auto">
            <div className="text-box">
              <h1 className="h1-heading-main admin">Terms &amp; Conditions</h1>
              <div className="text-box _33rem auto">
                <p className="paragraph no-margin">
                  Plain-language guidelines for shopping, freshness, and pan-India delivery with
                  Eats nRoots.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section">
        <div className="admin-body-container">
          <div className="admin-info-wrapper">
            <div className="admin-content-wrapper">
              <div className="admin-text-box">
                <h2 className="admins-sub-page-h2-heading admin smaller">Orders &amp; Pricing</h2>
                <p className="admin-paragraph">
                  All roasted makhana pouch prices are listed in Indian Rupees (INR), inclusive of
                  applicable taxes. Reseal the zip-lock pouch tightly after opening to keep your fox
                  nuts crisp.
                </p>
              </div>
            </div>
            <div className="admin-content-wrapper">
              <div className="admin-text-box">
                <h2 className="admins-sub-page-h2-heading admin smaller">Returns &amp; Freshness Promise</h2>
                <p className="admin-paragraph">
                  If any pouch arrives damaged or less than perfectly crunchy, write to us within 7
                  days of delivery and we will replace it immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

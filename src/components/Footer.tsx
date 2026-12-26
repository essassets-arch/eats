import { Link, useLocation } from 'react-router-dom';
import { ASSETS } from '../content/assets';
import { NAV_COLUMNS } from '../content/siteData';
import { BrandWordmark } from './BrandWordmark';

export function Footer() {
  const { pathname } = useLocation();

  return (
    <footer className="section brown">
      <div className="w-layout-blockcontainer container footer-navigation w-container">
        <div className="footer-inner">
          <div className="footer-column _01">
            <div className="w-layout-vflex footer-left-block">
              <Link
                to="/"
                aria-current={pathname === '/' ? 'page' : undefined}
                className={`footer-logo-wrapper w-inline-block${pathname === '/' ? ' w--current' : ''}`}
              >
                <BrandWordmark variant="footer" />
              </Link>

              <div className="footer-inner-content">
                <div className="footer-column-container main">
                  <div className="footer-column _04">
                    <div className="w-layout-hflex footer-inner-column">
                      {NAV_COLUMNS.map((col) => (
                        <div key={col.title} className="foot-column">
                          <div className="nav-link text-weight-medium">{col.title}</div>
                          <div className="footer-links-wrapper-main">
                            {col.links.map((item) => {
                              const isCurrent = pathname === item.to;
                              return (
                                <Link
                                  key={item.to}
                                  to={item.to}
                                  aria-current={isCurrent ? 'page' : undefined}
                                  className={`link-main${isCurrent ? ' w--current' : ''}`}
                                >
                                  {item.label}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="w-layout-vflex social-footer">
                    <p className="footer-form-title _02">Follow us</p>
                    <div className="social-group marquee">
                      {ASSETS.socialIcons.map((icon) => (
                        <Link
                          key={icon.alt}
                          to={icon.to}
                          aria-label={icon.alt}
                          className="social-link fill w-inline-block"
                        >
                          <img
                            width="30"
                            height="30"
                            alt={icon.alt}
                            src={icon.src}
                            loading="lazy"
                            decoding="async"
                            className="social-icon-02"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="copywrite">
                <p className="footer-copyright">© 2026 Eats nRoots. All Rights Reserved</p>
                <div className="ss-footer-legal-links">
                  <Link to="/privacy">Privacy Policy</Link>
                  <Link to="/terms">Terms &amp; Conditions</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-column">
            <div className="footer-box-container">
              <div className="text-box footer-box">
                <div className="review-stars footer">
                  <img
                    loading="lazy"
                    src={ASSETS.fiveStars}
                    alt="Five stars."
                    className="_5-stars-image product-image"
                  />
                  <p className="text-block no-margin">1,240+ Reviews</p>
                </div>
                <div className="footer-box-title">Loved across India</div>
                <p className="paragraph no-margin">
                  Praised for its jumbo snap and bold desi spices, our slow-roasted makhana is a
                  daily favorite for guilt-free crunching.
                </p>
              </div>
              <div className="image-wrapper hand-can-footer">
                <img
                  width="30"
                  height="30"
                  alt="Hand holding a Eats nRoots slow-roasted fox nut pouch."
                  src={ASSETS.footerHandPouch}
                  loading="lazy"
                  decoding="async"
                  className="content-image _100"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

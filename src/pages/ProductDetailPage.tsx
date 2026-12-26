import { FormEvent, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ASSETS } from '../content/assets';
import { formatPriceInr, getProductBySlug, PRODUCTS } from '../content/products';
import { PDP_DRIP_BENEFITS, PDP_MARQUEE_ITEMS } from '../content/siteData';
import { useCart } from '../context/CartContext';
import { useGsapAnimations } from '../hooks/useGsapAnimations';
import { PageShell } from '../components/PageShell';
import { CurvedArchEmblem } from '../components/BrandWordmark';
import { FlavorSlider } from '../components/FlavorSlider';
import { FaqSection } from '../components/FaqSection';
import { MeltingDripSvg } from '../components/Icons';
import { NotFoundPage } from './NotFoundPage';

export function ProductDetailPage() {
  const { slug = 'peri-peri' } = useParams();
  const product = getProductBySlug(slug);
  const { addItem } = useCart();

  const [activeTab, setActiveTab] = useState<'buy' | 'stores'>('buy');
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useGsapAnimations(`product-${slug}`, { enableFlavorSliderSplash: true });

  useEffect(() => {
    setQuantity(1);
    setActiveTab('buy');
  }, [slug]);

  if (!product) {
    return <NotFoundPage />;
  }

  const otherFlavors = PRODUCTS.filter((p) => p.slug !== product.slug);

  const handleAddToCart = (e: FormEvent) => {
    e.preventDefault();
    if (adding) return;
    setAdding(true);
    window.setTimeout(() => {
      addItem(product.slug, quantity);
      setAdding(false);
    }, 180);
  };

  return (
    <PageShell
      title={`${product.name} — Eats nRoots`}
      description={`${product.name} slow-roasted Mithila makhana by Eats nRoots. ${product.tastingNote}`}
    >
      {/* Section 1: Product Hero */}
      <section className="section">
        <div className="w-layout-blockcontainer container product-page-hero w-container">
          <div className="content-wrapper product-page-hero">
            <div className="product-page-hero-block-01">
              <div className="content-inner-wrapper product-page">
                <div className="heading-container product-page-hero">
                  <div
                    delay="0.2"
                    fade-up=""
                    page-load=""
                    duration="0.8"
                    className="review-stars product-page"
                  >
                    <img
                      loading="eager"
                      src={ASSETS.fiveStars}
                      alt="Five stars."
                      className="_5-stars-image product-image"
                    />
                    <p className="text-block no-margin">1,240+ Reviews</p>
                  </div>

                  <h1
                    delay="0.3"
                    text-split=""
                    words-slide-up=""
                    page-load=""
                    duration="0.3"
                    className="h1-heading-main"
                  >
                    {product.name}
                  </h1>

                  <div className="pricing-wrapper">
                    <p
                      delay="0.2"
                      fade-up=""
                      duration="0.4"
                      page-load=""
                      className="text-block no-margin"
                    >
                      {formatPriceInr(product.pricePaise)}
                      <span className="pdp-weight-pill">{product.weightLabel}</span>
                    </p>
                  </div>
                  <p className="pdp-tasting-note">{product.tastingNote}</p>
                </div>
              </div>

              {/* Other 5 flavors switcher */}
              <div className="flavors-container">
                <div className="flavors-heading">
                  <p
                    delay="0.2"
                    fade-up=""
                    duration="0.4"
                    page-load=""
                    className="text-block no-margin"
                  >
                    Discover our Eats nRoots flavors:
                  </p>
                </div>

                <div className="flavors-collection-list-wrapper w-dyn-list">
                  <div
                    delay="0.2"
                    page-load=""
                    slide-up-fast=""
                    duration="0.3"
                    stagger="0.1"
                    role="list"
                    className="flavors-collection-list w-dyn-items"
                  >
                    {otherFlavors.map((flavor) => (
                      <div key={flavor.slug} role="listitem" className="flavor-item w-dyn-item">
                        <Link
                          to={`/product/${flavor.slug}`}
                          className="product-page-flavor-link-block w-inline-block"
                        >
                          <div className="flavor-can-box">
                            <img
                              loading="lazy"
                              src={flavor.flavorThumbImage}
                              alt={flavor.name}
                              className="flavor-can"
                            />
                            <p className="flavor-name">{flavor.name}</p>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tabbed Buy Now / Find in Stores widget */}
              <div
                className="product-page-tabs w-tabs"
                delay="0.2"
                page-load=""
                fade-up=""
                duration="0.3"
              >
                <div className="product-page-tabs-menu w-tab-menu" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'buy'}
                    className={`tab-link-product-page _01 w-inline-block w-tab-link${
                      activeTab === 'buy' ? ' w--current' : ''
                    }`}
                    onClick={() => setActiveTab('buy')}
                  >
                    {activeTab === 'buy' && <div className="active-tab-link" />}
                    <div className="tab-text-block product-page">Buy Now</div>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'stores'}
                    className={`tab-link-product-page _02 w-inline-block w-tab-link${
                      activeTab === 'stores' ? ' w--current' : ''
                    }`}
                    onClick={() => setActiveTab('stores')}
                  >
                    {activeTab === 'stores' && <div className="active-tab-link" />}
                    <div className="tab-text-block product-page">Find in Stores</div>
                  </button>
                </div>

                <div className="tabs-content-wrapper-02 product-page w-tab-content">
                  {/* Tab 1: Buy Now */}
                  <div
                    role="tabpanel"
                    className={`tabs-content w-tab-pane${
                      activeTab === 'buy' ? ' w--tab-active' : ''
                    }`}
                  >
                    <div className="add-to-cart-block-wrapper-2 _02">
                      <form
                        className="w-commerce-commerceaddtocartform default-state"
                        onSubmit={handleAddToCart}
                      >
                        <div className="product-page-info-cta-container-2">
                          <div className="quantity-wrapper">
                            <input
                              type="number"
                              aria-label="Quantity"
                              inputMode="numeric"
                              name="commerce-add-to-cart-quantity-input"
                              min={1}
                              max={99}
                              className="w-commerce-commerceaddtocartquantityinput quantity-number"
                              value={quantity}
                              onChange={(e) => {
                                const parsed = parseInt(e.target.value, 10);
                                setQuantity(Number.isFinite(parsed) && parsed > 0 ? Math.min(99, parsed) : 1);
                              }}
                            />
                          </div>
                          <button
                            type="submit"
                            disabled={adding}
                            aria-busy={adding}
                            aria-haspopup="dialog"
                            className="w-commerce-commerceaddtocartbutton add-to-cart-button-main product-page"
                          >
                            {adding ? 'Adding to cart...' : 'Add to cart'}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>

                  {/* Tab 2: Find in Stores */}
                  <div
                    role="tabpanel"
                    className={`tabs-content w-tab-pane${
                      activeTab === 'stores' ? ' w--tab-active' : ''
                    }`}
                  >
                    <div className="text-box-03 medium-width product-page-find-in-stores">
                      <div className="location-logo-grid-container product-page">
                        <div className="w-layout-grid location-logo-grid">
                          {ASSETS.pdpRetailLogos.map((logo, idx) => (
                            <div
                              key={logo}
                              className={
                                idx === ASSETS.pdpRetailLogos.length - 1
                                  ? 'grid-block-02 display-none-mobile'
                                  : 'grid-block-02'
                              }
                            >
                              <div className="location-logo-image-wrapper product-page">
                                <img
                                  loading="lazy"
                                  src={logo}
                                  alt="Retail partner logo"
                                  className="content-image _100-width-height"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Hero Crunch Burst + Pouch */}
            <div className="product-page-hero-block-02">
              <div className="product-image-container">
                <img
                  className="product-image-splash"
                  delay="0.4"
                  page-load=""
                  src={ASSETS.pdpHeroSplash}
                  alt="Burst of roasted makhana seeds and spices."
                  fade-up=""
                  duration="0.3"
                  loading="eager"
                />
                <img
                  className="product-image"
                  delay="0.2"
                  page-load=""
                  src={product.pdpHeroImage}
                  alt={`${product.name} roasted makhana pouch`}
                  fade-up=""
                  duration="0.4"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Text Marquee Bar */}
      <section className="section overflows-hidden">
        <div className="w-layout-blockcontainer container product-page-intro-marquee w-container">
          <div className="content-wrapper product-page-intro-marquee">
            <div className="marquee-main-content-contain product-page">
              <div className="marquee-horizontal-wrap alternate ss-pdp-text-marquee">
                {[0, 1, 2, 3].map((panel) => (
                  <div key={panel} className="marquee-horizontal-panel-alternate-01">
                    {PDP_MARQUEE_ITEMS.map((text, idx) => (
                      <div key={`${panel}-${idx}`} className="marquee-image-bottom-wrapper pdp">
                        <div className="marquee-text-product-page">{text}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Curved Arch Intro + 6 Nutrition Blobs */}
      <section className="section">
        <div className="w-layout-blockcontainer container product-page-intro w-container">
          <div className="content-wrapper product-page-intro">
            <div className="curved-content-container">
              <div duration="0.3" fade-up="" className="curved-image-wrapper">
                <CurvedArchEmblem />
              </div>
              <div
                delay="0.2"
                scale-bounce=""
                duration="0.3"
                className="image-wrapper product-page-intro"
              >
                <img
                  src={ASSETS.pdpArchHandPhoto}
                  loading="lazy"
                  alt="Hand holding a matte Eats nRoots pouch"
                  className="content-image _100 cover"
                />
              </div>
              <div
                delay="0.2"
                fade-up=""
                duration="0.3"
                className="text-box product-page-intro-sub"
              >
                <p className="product-page-intro-sub-text no-margin">
                  Eats nRoots was built for snackers who want fearless Indian flavor with honest
                  nutrition. We slow-roast jumbo Mithila lotus seeds in tiny batches for maximum
                  snap—zero palm oil, zero frying, zero shortcuts.
                </p>
              </div>

              <div
                stagger="0.1"
                slide-up=""
                duration="0.3"
                className="w-layout-grid benefits-grid product-page"
              >
                {PDP_DRIP_BENEFITS.map((item, idx) => (
                  <div key={idx} className="grid-block">
                    <div className="benefit-icon-wrapper">
                      <div className="benefits-icon-inner-wrapper">
                        <div className="inner-drip-benefit-title">
                          <span className="larger-size-benefit _02">{item.line1}</span>
                          {item.line2}
                        </div>
                      </div>
                      <div className="drip-svg w-embed">
                        <MeltingDripSvg />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Full-Width Lifestyle Banner */}
      <section className="section">
        <div className="w-layout-blockcontainer container product-page-lifestyle w-container">
          <div
            className="two-women-product-page"
            role="img"
            aria-label="Friends sharing roasted Eats nRoots fox nuts at an outdoor cafe"
          />
        </div>
      </section>

      {/* Section 5: Flavor Slider */}
      <FlavorSlider />

      {/* Section 6: FAQ */}
      <FaqSection containerClass="product-page-faq" />
    </PageShell>
  );
}

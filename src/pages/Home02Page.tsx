import { Fragment, useState } from 'react';
import { ASSETS } from '../content/assets';
import {
  HOME02_COMPARISON_ROWS,
  HOME02_DRIP_BENEFITS,
  HOME02_TESTIMONIALS,
} from '../content/siteData';
import { useGsapAnimations } from '../hooks/useGsapAnimations';
import { PageShell } from '../components/PageShell';
import { AnimatedButton } from '../components/AnimatedButton';
import { BrandWordmark } from '../components/BrandWordmark';
import { FlavorSlider } from '../components/FlavorSlider';
import {
  MeltingDripSvg,
  QuoteMarkIcon,
  SliderArrowLeftIcon,
  SliderArrowRightIcon,
} from '../components/Icons';

export function Home02Page() {
  useGsapAnimations('home-02', { enableFlavorSliderSplash: true });
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const prevTestimonial = () => {
    setTestimonialIdx((prev) => Math.max(0, prev - 1));
  };

  const nextTestimonial = () => {
    setTestimonialIdx((prev) => Math.min(HOME02_TESTIMONIALS.length - 1, prev + 1));
  };

  return (
    <PageShell
      title="Home 02 — Eats nRoots"
      description="Discover Eats nRoots slow-roasted fox nuts—hand-picked from Mithila, tossed in real Indian spices, and sealed crisp."
      animateNavOnLoad
    >
      {/* Section 1: 3-Pouch Crunch Hero */}
      <section className="section overflows-hidden">
        <div className="w-layout-blockcontainer container home-hero-02 w-container">
          <div className="content-wrapper home-hero-02">
            <div duration="0.8" fade-up="" page-load="" className="review-stars">
              <img
                loading="eager"
                src={ASSETS.fiveStars}
                alt="Five stars."
                className="_5-stars-image product-image"
              />
              <p className="text-block no-margin">1,240+ Reviews</p>
            </div>
            <div className="heading-container home-hero _02">
              <h1
                delay="0.3"
                text-split=""
                words-slide-up=""
                page-load=""
                duration="0.3"
                className="h1-heading-main"
              >
                Bold Roasted Crunch, Ready Anytime
              </h1>
            </div>
            <div className="text-box home-sub">
              <p delay="0.5" fade-up="" page-load="" duration="0.4" className="paragraph">
                Light, crispy lotus seeds—slow-roasted in pure spices and sealed fresh.
              </p>
              <AnimatedButton
                to="/all-products"
                label="Shop Now"
                delay="0.7"
                duration="0.4"
                fadeUp
                pageLoad
              />
            </div>
          </div>

          <div className="home-02-hero-splash-container">
            <div className="hero-cans-container _02">
              <div className="image-wrapper home-hero-can-01">
                <img
                  className="content-image _100"
                  delay="0.6"
                  page-load=""
                  src={ASSETS.home02Pouch1}
                  alt="Eats nRoots Peri Peri pouch"
                  slide-up-fast=""
                  duration="0.3"
                  loading="eager"
                />
              </div>
              <div className="image-wrapper home-hero-can-03">
                <img
                  className="content-image _100"
                  delay="0.6"
                  page-load=""
                  src={ASSETS.home02Pouch2}
                  alt="Eats nRoots Cheese & Herbs pouch"
                  slide-up-fast=""
                  duration="0.3"
                  loading="eager"
                />
              </div>
              <div className="image-wrapper home-hero-can-02">
                <img
                  className="content-image _100"
                  delay="0.6"
                  page-load=""
                  src={ASSETS.home02Pouch3}
                  alt="Eats nRoots Himalayan Pink Salt pouch"
                  slide-up-fast=""
                  duration="0.3"
                  loading="eager"
                />
              </div>
            </div>
            <div className="splash-home-02-holder">
              <img
                className="content-image _100 coffee-splash-02"
                delay="0.4"
                page-load=""
                src={ASSETS.home02BurstSplash}
                alt=""
                slide-up-fast=""
                duration="0.3"
                loading="lazy"
              />
              <img
                className="content-image _100 coffee-splash-01"
                delay="0.4"
                page-load=""
                src={ASSETS.home02BurstSplash}
                alt="Burst of roasted makhana seeds and spices"
                slide-up-fast=""
                duration="0.3"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Intro + 4 Organic Nutrition Blobs */}
      <section className="section overflows-hidden home-02-intro">
        <div className="w-layout-blockcontainer container home-intro-02 home-02-intro-image-one w-container">
          <div className="content-wrapper home-02-intro">
            <div className="heading-eyebrow-container">
              <div duration="0.3" fade-up="" className="heading-eyebrow">
                <div className="eyebrow home-02-intro">What is</div>
              </div>
            </div>

            <div className="w-layout-grid heading-grid center flex-vertical-left-mobile">
              <div className="grid-block ss-grid-home02-intro">
                <div className="text-box home-02-intro-sub">
                  <div className="h2-heading-intro-home-second">
                    <h2
                      delay="0.2"
                      text-split=""
                      words-slide-up=""
                      duration="0.3"
                      scroll=""
                      className="h2-main-heading"
                    >
                      Eats nRoots
                    </h2>
                  </div>
                  <div className="text-box home-02-intro-sub-inner">
                    <p delay="0.2" fade-up="" duration="0.3" className="paragraph">
                      Eats nRoots slow-roasts jumbo Mithila fox nuts in real Indian spices for a
                      light, airy crunch with zero palm oil.
                    </p>
                  </div>

                  <div
                    delay="0.2"
                    fade-up=""
                    duration="0.3"
                    stagger="0.1"
                    className="w-layout-grid benefits-grid"
                  >
                    {HOME02_DRIP_BENEFITS.map((item, idx) => (
                      <div key={idx} className="grid-block">
                        <div className="benefit-icon-wrapper">
                          <div className="benefits-icon-inner-wrapper">
                            <div className="inner-drip-benefit-title">
                              <span className="larger-size-benefit">{item.line1}</span>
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
          </div>
        </div>

        <div className="intro-images-holder">
          <div duration="0.5" scale-up="" className="image-wrapper home-02-intro-one">
            <img
              className="content-image _100"
              src={ASSETS.home02SideRight}
              alt="Enjoying roasted makhana outdoors in morning sunlight"
              loading="lazy"
            />
          </div>
          <div duration="0.5" scale-up="" className="image-wrapper home-02-intro-second">
            <img
              className="content-image _100"
              src={ASSETS.home02SideLeft}
              alt="Friends sharing Eats nRoots pouches at a sunlit cafe"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Flavor Slider */}
      <FlavorSlider />

      {/* Section 4: Monthly Variety Box Promo */}
      <section className="section overflows-hidden">
        <div className="w-layout-blockcontainer container subscribe w-container">
          <div className="content-wrapper home-02-subscribe">
            <div stagger="0.2" scale-bounce="" duration="0.6" className="column subscribe-left">
              <div className="heading-text-box subscribe-home-02">
                <h2
                  scroll=""
                  text-split=""
                  words-slide-up=""
                  duration="0.3"
                  className="h2-main-heading two-column-size"
                >
                  Subscribe for a fresh Crunch Box every month
                </h2>
                <div className="text-box home-sub">
                  <p delay="0.3" fade-up="" duration="0.3" className="paragraph">
                    Loved by families and busy teams across India—get all six slow-roasted Mithila
                    makhana flavors delivered fresh to your doorstep every month.
                  </p>
                  <AnimatedButton
                    to="/all-products"
                    label="Build Box"
                    delay="0.5"
                    duration="0.4"
                    fadeUp
                  />
                </div>
              </div>
            </div>

            <div className="column subscribe-right">
              <div duration="0.5" scale-up="" className="image-wrapper subscribe-box">
                <img
                  className="content-image _100"
                  src={ASSETS.home02VarietyBox}
                  alt="Eats nRoots 6-pack monthly variety tasting box"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Comparison Matrix */}
      <section className="section">
        <div className="w-layout-blockcontainer container fact-stats w-container">
          <div className="content-wrapper fact-stats">
            <div className="column fact-stats-left">
              <div className="can-splash-main-container">
                <div className="hand-splash-inner-wrapper">
                  <div className="can-splash-top-cut-off-bg" />
                  <img
                    src={ASSETS.home02CompareHand}
                    loading="lazy"
                    alt="Hand pouring slow-roasted makhana fox nuts in motion"
                    className="content-image _100 hand-splash-facts-01"
                  />
                  <img
                    src={ASSETS.home02CompareHand}
                    loading="lazy"
                    alt="Hand pouring roasted makhana"
                    className="content-image _100 hand-splash-facts-02"
                  />
                </div>
              </div>
            </div>

            <div className="column fact-stats-right">
              <div className="heading-text-box stat-facts">
                <h2
                  scroll=""
                  text-split=""
                  words-slide-up=""
                  duration="0.3"
                  className="h2-main-heading two-column-size"
                >
                  Why Eats nRoots beats fried chips
                </h2>
                <div className="text-box home-sub facts-stats-home-02">
                  <p delay="0.3" fade-up="" duration="0.3" className="paragraph">
                    Keep your snack shelf stocked with slow-roasted fox nuts that satisfy savory
                    cravings without palm oil, frying grease, or afternoon sluggishness.
                  </p>
                  <AnimatedButton to="/about-01" label="About Us" delay="0.5" duration="0.4" fadeUp />
                </div>
              </div>

              <div duration="0.5" fade-up="" className="fact-chart">
                <div className="w-layout-grid fact-inner-top-grid">
                  <div className="grid-block ss-fact-head-left">
                    <div className="fact-stat-title">Benefits</div>
                  </div>
                  <div className="grid-block ss-fact-head-logo">
                    <div className="image-wrapper fact-logo">
                      <BrandWordmark variant="table" />
                    </div>
                  </div>
                  <div className="grid-block ss-fact-head-right">
                    <div className="top-right-fact-title-wrapper">
                      <div className="fact-stat-title">Fried Chips</div>
                    </div>
                  </div>
                </div>

                <div className="fact-divider-line" />

                <div className="w-layout-grid fact-inner-grid-main">
                  {HOME02_COMPARISON_ROWS.map((benefit) => (
                    <Fragment key={benefit}>
                      <div className="grid-block ss-fact-cell-center">
                        <div className="fact-stat-title">{benefit}</div>
                      </div>
                      <div className="grid-block ss-fact-cell-stretch">
                        <div className="fact-checkmark">
                          <img
                            src={ASSETS.compareCheck}
                            loading="lazy"
                            alt="Included in Eats nRoots"
                            className="small-checkmark"
                          />
                        </div>
                      </div>
                      <div className="grid-block ss-fact-cell-center">
                        <div className="fact-x-wrapper">
                          <img
                            src={ASSETS.compareClose}
                            loading="lazy"
                            alt="Not in fried chips"
                            className="small-x"
                          />
                        </div>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Testimonials Slider */}
      <section className="section overflow-hidden">
        <div className="w-layout-blockcontainer container review-slider-02 w-container">
          <div className="content-wrapper recent-work">
            <div className="slider-content-blocks-container">
              <div className="content-block slider _01">
                <div className="heading-text-box stat-facts">
                  <div className="text-box home-sub">
                    <h2
                      scroll=""
                      text-split=""
                      words-slide-up=""
                      duration="0.3"
                      className="h2-main-heading two-column-size"
                    >
                      What Snackers Are Saying
                    </h2>
                    <p delay="0.3" fade-up="" duration="0.3" className="paragraph">
                      Loved across 30+ Indian cities, Eats nRoots is known for jumbo kernels,
                      clean spice coatings, and crisp snap straight from the pouch.
                    </p>
                  </div>
                </div>
              </div>

              <div className="content-block slider">
                <div
                  className="review-slider-02 w-slider"
                  role="region"
                  aria-label="Customer testimonials"
                >
                  <div className="review-slider-mask w-slider-mask">
                    <div
                      className="ss-slider-track"
                      style={{ transform: `translate3d(-${testimonialIdx * 100}%, 0, 0)` }}
                    >
                      {HOME02_TESTIMONIALS.map((t, idx) => (
                        <div key={idx} className="review-slide-02 w-slide ss-slider-slide">
                          <div className="testimonial-card">
                            <div className="testimonial-content-03">
                              <div className="testimonial-card-header">
                                <div className="quote-icon w-embed">
                                  <QuoteMarkIcon />
                                </div>
                                <div className="_5-star-review-container">
                                  <img
                                    alt="Five stars."
                                    src={ASSETS.fiveStars}
                                    loading="lazy"
                                    decoding="async"
                                    className="content-image _100"
                                  />
                                </div>
                                <p className="review-quote-02">{t.quote}</p>
                              </div>

                              <div className="reviewer-info-wrapper">
                                <div className="testimonial-avatar-03">
                                  <img
                                    alt={t.name}
                                    src={t.avatar}
                                    loading="lazy"
                                    className="testimonial-avatar-image"
                                  />
                                  <div className="background-color background-yellow" />
                                </div>
                                <div className="review-info-holder">
                                  <div className="reviewer-name-02">{t.name}</div>
                                  <div className="reviewer-city">{t.location}</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    className="review-prev _03 w-slider-arrow-left"
                    onClick={prevTestimonial}
                    disabled={testimonialIdx === 0}
                  >
                    <div className="icon-regular w-embed">
                      <SliderArrowLeftIcon />
                    </div>
                  </button>

                  <button
                    type="button"
                    aria-label="Next testimonial"
                    className="review-next _03 w-slider-arrow-right"
                    onClick={nextTestimonial}
                    disabled={testimonialIdx === HOME02_TESTIMONIALS.length - 1}
                  >
                    <div className="icon-regular w-embed">
                      <SliderArrowRightIcon />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Brand Story / About Home */}
      <section className="section">
        <div className="w-layout-blockcontainer container about-home w-container">
          <div className="content-wrapper about-home">
            <div className="column about-left">
              <div duration="0.3" fade-up="" className="image-wrapper about-02">
                <img
                  alt="Artisanal makhana roasting in a traditional brass kadhai."
                  src={ASSETS.aboutHomeLeft}
                  loading="lazy"
                  className="content-image _100 cover"
                />
              </div>
              <div className="heading-text-box about-home">
                <div className="text-box">
                  <h2
                    scroll=""
                    text-split=""
                    words-slide-up=""
                    duration="0.3"
                    className="h2-main-heading home-about"
                  >
                    We make clean Indian snacking simple, bold, and wildly crunchy
                  </h2>
                  <p delay="0.2" fade-up="" duration="0.3" className="paragraph">
                    Eats nRoots was created for people who refuse to choose between bold taste and
                    clean ingredients. No palm oil, no shortcuts—just slow-roasted Mithila fox nuts
                    ready wherever your day goes.
                  </p>
                  <AnimatedButton to="/about-01" label="About Us" delay="0.5" duration="0.4" fadeUp />
                </div>
              </div>
            </div>
            <div className="column about-right">
              <div
                delay="0.2"
                fade-up=""
                duration="0.3"
                className="image-wrapper about-right home-02"
              >
                <img
                  loading="lazy"
                  src={ASSETS.aboutHomeRight}
                  alt="Woman enjoying Himalayan pink salt makhana in sunlit living space."
                  className="content-image _100 about-home"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../content/assets';
import { PRODUCTS } from '../content/products';
import { HOME_BENEFIT_PILLS, HOME_REVIEWS } from '../content/siteData';
import { useGsapAnimations } from '../hooks/useGsapAnimations';
import { PageShell } from '../components/PageShell';
import { AnimatedButton } from '../components/AnimatedButton';
import { ProductCard } from '../components/ProductCard';
import { SliderArrowLeftIcon, SliderArrowRightIcon } from '../components/Icons';

export function Home01Page() {
  useGsapAnimations('home-01', {
    enableCanFloat: true,
    enableIntroHoverStack: true,
  });

  const [reviewIdx, setReviewIdx] = useState(0);
  const [heroPlaying, setHeroPlaying] = useState(true);
  const [heroMuted, setHeroMuted] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      vid.pause();
      setHeroPlaying(false);
    } else {
      vid.play().catch(() => { });
    }
  }, []);

  const handleToggleHeroVideo = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => { });
      setHeroPlaying(true);
    } else {
      vid.pause();
      setHeroPlaying(false);
    }
  };

  const handleToggleHeroMute = () => {
    const vid = heroVideoRef.current;
    const nextMuted = !heroMuted;
    if (vid) vid.muted = nextMuted;
    setHeroMuted(nextMuted);
  };

  const handleToggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => { });
      setVideoPlaying(true);
    } else {
      vid.pause();
      setVideoPlaying(false);
    }
  };

  const prevReview = () => setReviewIdx((i) => (i - 1 + HOME_REVIEWS.length) % HOME_REVIEWS.length);
  const nextReview = () => setReviewIdx((i) => (i + 1) % HOME_REVIEWS.length);

  return (
    <PageShell
      title="Eats nRoots — Slow-Roasted Fox Nuts"
      description="Eats nRoots slow-roasts hand-picked Mithila jumbo fox nuts in bold Indian spices. Zero palm oil, never fried, irresistibly crunchy."
      navVariant="light"
      animateNavOnLoad
    >
      {/* Section 1: Full-Bleed Cinematic Makhana Hero Banner Video */}
      <section className="section overflows-hidden ss-hero-video-section">
        <video
          ref={heroVideoRef}
          className="ss-hero-video-el"
          src={ASSETS.heroBannerVideo}
          poster={ASSETS.heroBannerPoster}
          autoPlay
          loop
          muted={heroMuted}
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="ss-hero-video-scrim" aria-hidden="true" />

        <div className="w-layout-blockcontainer container home-hero ss-hero-video-content w-container">
          <div className="content-wrapper home-hero ss-hero-video-inner">
            <div duration="0.8" fade-up="" page-load="" className="review-stars ss-hero-stars">
              <img
                loading="eager"
                src={ASSETS.fiveStars}
                alt="Five stars."
                className="_5-stars-image product-image"
              />
              <p className="text-block no-margin">1,240+ Reviews</p>
            </div>
            <div className="heading-container home-hero">
              <h1
                delay="0.3"
                text-split=""
                words-slide-up=""
                page-load=""
                duration="0.3"
                className="h1-heading-main ss-hero-video-h1"
              >
                Crisp Roasted Makhana, Perfectly Spiced
              </h1>
            </div>
            <div className="text-box home-sub ss-hero-video-sub">
              <p delay="0.5" fade-up="" page-load="" duration="0.4" className="paragraph">
                Slow-roasted in small batches, never fried.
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
        </div>

        {/* Bottom-right Play/Pause & Mute/Unmute cinema controls */}
        <div className="ss-hero-video-controls" role="group" aria-label="Hero video controls">
          <button
            type="button"
            className="ss-hero-ctrl-btn"
            aria-label={heroPlaying ? 'Pause hero video' : 'Play hero video'}
            aria-pressed={!heroPlaying}
            onClick={handleToggleHeroVideo}
          >
            {heroPlaying ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <rect x="3" y="2.5" width="3.5" height="11" rx="1" />
                <rect x="9.5" y="2.5" width="3.5" height="11" rx="1" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4.2 2.7a.8.8 0 0 1 1.22-.68l8.1 5.3a.8.8 0 0 1 0 1.36l-8.1 5.3A.8.8 0 0 1 4.2 13.3V2.7Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="ss-hero-ctrl-btn"
            aria-label={heroMuted ? 'Unmute hero video sound' : 'Mute hero video sound'}
            aria-pressed={!heroMuted}
            onClick={handleToggleHeroMute}
          >
            {heroMuted ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <line x1="22" y1="9" x2="16" y2="15" />
                <line x1="16" y1="9" x2="22" y2="15" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>
        </div>
      </section>

      {/* Section 2: AS SEEN IN Press Strip */}
      <section className="section overflow-hidden brown">
        <div className="w-layout-blockcontainer container home-logos w-container">
          <div className="logo-middle-grid-block only-mobile ss-grid-logo-cell">
            <div className="logo-grid-mask">
              <div className="logo-middle-track">
                <div className="logo-middle-title">AS SEEN IN</div>
              </div>
            </div>
          </div>

          <div className="w-layout-grid logo-grid-list">
            <div className="logo-grid-wrapper display-none-mobile ss-grid-logo-cell">
              <div className="logo-grid-mask">
                <div className="logo-grid-track ss-logo-ticker">
                  {ASSETS.pressTracks[0].map((src, i) => (
                    <img key={i} loading="lazy" src={src} alt="Press logo" className="logo-grid-image" />
                  ))}
                </div>
              </div>
            </div>

            <div className="logo-grid-wrapper ss-grid-logo-cell">
              <div className="logo-grid-mask">
                <div className="logo-grid-track ss-logo-ticker ss-delay-1">
                  {ASSETS.pressTracks[1].map((src, i) => (
                    <img key={i} loading="lazy" src={src} alt="Press logo" className="logo-grid-image" />
                  ))}
                </div>
              </div>
            </div>

            <div className="logo-middle-grid-block">
              <div className="logo-grid-mask">
                <div className="logo-middle-track">
                  <div className="logo-middle-title">AS SEEN IN</div>
                </div>
              </div>
            </div>

            <div className="logo-grid-wrapper ss-grid-logo-cell">
              <div className="logo-grid-mask">
                <div className="logo-grid-track ss-logo-ticker ss-delay-2">
                  {ASSETS.pressTracks[2].map((src, i) => (
                    <img key={i} loading="lazy" src={src} alt="Press logo" className="logo-grid-image" />
                  ))}
                </div>
              </div>
            </div>

            <div className="logo-grid-wrapper ss-grid-logo-cell">
              <div className="logo-grid-mask">
                <div className="logo-grid-track ss-logo-ticker ss-delay-3">
                  {ASSETS.pressTracks[3].map((src, i) => (
                    <img key={i} loading="lazy" src={src} alt="Press logo" className="logo-grid-image" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Brand Intro + Interactive 3-Photo Stack */}
      <section className="section overflow-hidden">
        <div className="w-layout-blockcontainer container home-intro w-container">
          <div className="w-layout-grid heading-grid center flex-vertical-left-mobile">
            <div className="grid-block ss-grid-home-intro">
              <div className="text-box intro-sub">
                <h2 className="h2-main-heading">
                  REAL CRUNCH
                  <br />
                  WITHOUT ANY COMPROMISE.
                </h2>
              </div>
            </div>
          </div>

          <div className="content-wrapper home-intro">
            <div stagger="0.2" scale-bounce="" duration="0.6" className="column intro-left">
              <div className="image-wrapper intro-03">
                <img
                  alt="Two friends smiling and sharing Eats nRoots pouches at a sunny cafe"
                  src={ASSETS.introPhotoTopRight}
                  loading="lazy"
                  className="content-image _100 cover"
                />
              </div>
              <div className="image-wrapper intro-01">
                <img
                  alt="Woman enjoying crunchy roasted makhana at her desk"
                  src={ASSETS.introPhotoLeft}
                  loading="lazy"
                  className="content-image _100 cover"
                />
              </div>
              <div className="intro-middle-image-wrapper">
                <img
                  loading="lazy"
                  src={ASSETS.introPhotoMiddle}
                  alt="Customer enjoying Eats nRoots roasted fox nuts outdoors in morning light"
                  className="content-image _100 cover"
                />
              </div>
            </div>

            <div className="column intro-right">
              <div className="heading-text-box intro">
                <h3 scroll="" text-split="" words-slide-up="" duration="0.2" className="h3-heading">
                  Fox nuts roasted the right way
                </h3>
                <div className="text-box home-sub">
                  <p delay="0.3" fade-up="" duration="0.3" className="paragraph">
                    We hand-pick jumbo 5+ Suta Mithila lotus seeds, slow-roast without a drop of
                    palm oil, and tumble them warm in real Indian spices for clean crunch anytime.
                  </p>
                  <AnimatedButton to="/about-01" label="Learn More" delay="0.3" duration="0.4" fadeUp />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: The Flavor Lineup */}
      <section className="section overflow-hidden">
        <div className="w-layout-blockcontainer container home-product w-container">
          <div className="w-layout-grid heading-grid tablet-flex-vetical-left">
            <div className="grid-block ss-grid-home-products-title">
              <div className="text-box">
                <h2
                  scroll=""
                  text-split=""
                  words-slide-up=""
                  duration="0.3"
                  className="h2-main-heading zero-margin"
                >
                  The Flavor Lineup
                </h2>
              </div>
            </div>
            <div className="grid-block auto-right ss-grid-home-products-cta">
              <AnimatedButton to="/all-products" label="View All" delay="0.3" duration="0.4" fadeUp />
            </div>
          </div>

          <div duration="0.4" fade-up="" className="content-wrapper home-product _02 ss-direct-products-wrap">
            <div className="column drinks-right ss-direct-products-col">
              <div className="collection-list-wrapper products-home w-dyn-list">
                <div role="list" className="collection-list product-home ss-direct-products w-dyn-items">
                  {PRODUCTS.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: The Reviews Are In */}
      <section className="section overflow-hidden">
        <div className="w-layout-blockcontainer container reviews w-container">
          <div className="review-slider-heading">
            <div className="w-layout-grid heading-grid review-slider-home">
              <div className="grid-block ss-grid-home-reviews">
                <div className="text-box testimonial-slider-heading">
                  <h2
                    scroll=""
                    text-split=""
                    words-slide-up=""
                    duration="0.3"
                    className="h2-main-heading zero-margin"
                  >
                    The reviews are in
                  </h2>
                </div>
              </div>
            </div>
          </div>

          <div className="background-video-wrapper reviews">
            <div className="review-background-video w-background-video w-background-video-atom">
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                poster={ASSETS.reviewsVideoPoster}
                style={{ backgroundImage: `url("${ASSETS.reviewsVideoPoster}")` }}
              >
                <source src={ASSETS.reviewsVideoMp4} type="video/mp4" />
                <source src={ASSETS.reviewsVideoWebm} type="video/webm" />
              </video>
              <div aria-live="polite">
                <button
                  type="button"
                  aria-label={videoPlaying ? 'Pause background video' : 'Play background video'}
                  className="w-backgroundvideo-backgroundvideoplaypausebutton play-button w-background-video--control"
                  onClick={handleToggleVideo}
                >
                  <span className="play-button-state">
                    <img
                      src={videoPlaying ? ASSETS.videoPause : ASSETS.videoPlay}
                      loading="lazy"
                      alt={videoPlaying ? 'Pause video' : 'Play video'}
                    />
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="review-slider">
            <div className="review-slider-nav" />
            <div duration="0.6" fade-up="" className="review-slider-wrapper">
              <div
                className="testimonial-slider w-slider"
                role="region"
                aria-label="Customer reviews"
              >
                <div className="testimonial-mask-overflow w-slider-mask">
                  <div
                    className="ss-slider-track"
                    style={{ transform: `translate3d(-${reviewIdx * 100}%, 0, 0)` }}
                  >
                    {HOME_REVIEWS.map((review, idx) => (
                      <div key={idx} className="testimonial-slide w-slide ss-slider-slide">
                        <div className="review-slide-inner-content">
                          <div className="review-slide-inner">
                            <div className="review-stars reviews-section">
                              <img
                                loading="lazy"
                                src={ASSETS.fiveStars}
                                alt="Five stars."
                                className="_5-stars-image product-image"
                              />
                            </div>
                            <div className="review-blurb">{review.blurb}</div>
                            <div className="text-box">
                              <p className="review-quote">{review.quote}</p>
                            </div>
                          </div>
                          <div className="review-horizontal-line" />
                          <div className="review-card-bottom">
                            <div className="reviewer-name">{review.author}</div>
                            <div className="review-verified">
                              <img
                                src={ASSETS.verifiedBadge}
                                loading="lazy"
                                alt="Verified buyer badge"
                                className="verified-badge"
                              />
                              <div>Verified</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Previous review"
                  className="testimonial-arrow w-slider-arrow-left"
                  onClick={prevReview}
                >
                  <div className="icon-regular w-embed">
                    <SliderArrowLeftIcon />
                  </div>
                </button>

                <button
                  type="button"
                  aria-label="Next review"
                  className="testimonial-arrow left w-slider-arrow-right"
                  onClick={nextReview}
                >
                  <div className="icon-regular w-embed">
                    <SliderArrowRightIcon />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Redesigned Editorial Roasting Craft & Purity Bento */}
      <section className="section overflow-hidden ss-craft-band">
        <div className="w-layout-blockcontainer container ss-craft-section w-container">
          {/* Top Asymmetric Editorial Header */}
          <div className="ss-craft-header" fade-up="" duration="0.4">
            <div className="ss-craft-header-left">
              <div className="ss-craft-kicker">
                <span className="ss-craft-kicker-line" aria-hidden="true" />
                <span>Small-Batch Mithila Roastery</span>
              </div>
              <h2 className="h2-main-heading ss-craft-h2">
                CLEAN SUPERFOOD SNACKING MADE FOR EVERYDAY
              </h2>
            </div>

            <div className="ss-craft-header-right">
              <h3 className="ss-craft-h3">We roast makhana the right way.</h3>
              <p className="paragraph ss-craft-lead">
                Crafted for 5 PM chai breaks, desk sprints, and late-night cravings alike—light,
                airy, and dusted with bold spices you can actually recognize.
              </p>
              <div className="ss-craft-cta">
                <AnimatedButton to="/about-01" label="Learn More" />
              </div>
            </div>
          </div>

          {/* Lower Asymmetric 2-Panel Bento: Craft Visual Stage + Structured Purity Ledger */}
          <div className="ss-craft-bento">
            <div className="ss-craft-stage" fade-up="" duration="0.45">
              <div className="ss-craft-stage-media">
                <img
                  alt="Hand pouring slow-roasted puffed makhana seeds from a pouch"
                  src={ASSETS.pouringHandMakhana}
                  loading="lazy"
                  className="ss-craft-image"
                />
              </div>
              <div className="ss-craft-metrics" aria-label="Roasting highlights">
                <div className="ss-craft-metric">
                  <span className="ss-craft-metric-val">5+ Suta</span>
                  <span className="ss-craft-metric-label">Jumbo Mithila Grade</span>
                </div>
                <div className="ss-craft-metric-sep" aria-hidden="true" />
                <div className="ss-craft-metric">
                  <span className="ss-craft-metric-val">100%</span>
                  <span className="ss-craft-metric-label">Slow-Roasted Crisp</span>
                </div>
                <div className="ss-craft-metric-sep" aria-hidden="true" />
                <div className="ss-craft-metric">
                  <span className="ss-craft-metric-val">0g</span>
                  <span className="ss-craft-metric-label">Palm Oil or Frying</span>
                </div>
              </div>
            </div>

            <div className="ss-craft-proof-stack" fade-up="" delay="0.1" duration="0.45">
              {/* Top 2 Positive Highlights */}
              <div className="ss-craft-positives">
                {HOME_BENEFIT_PILLS.filter((item) => item.positive).map((item) => (
                  <article key={item.label} className="ss-craft-pos-card">
                    <div className="ss-craft-pos-badge" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h4 className="ss-craft-pos-title">{item.label}</h4>
                    <p className="ss-craft-pos-desc">{item.detail}</p>
                  </article>
                ))}
              </div>

              {/* Bottom Deep-Espresso 3-Column Zero-Compromise Card */}
              <div className="ss-craft-exclusions">
                <div className="ss-craft-excl-eyebrow">What Never Enters Our Pouch</div>
                <div className="ss-craft-excl-grid">
                  {HOME_BENEFIT_PILLS.filter((item) => !item.positive).map((item) => (
                    <div key={item.label} className="ss-craft-excl-item">
                      <div className="ss-craft-excl-head">
                        <span className="ss-craft-excl-badge" aria-hidden="true">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </span>
                        <span className="ss-craft-excl-title">{item.label}</span>
                      </div>
                      <p className="ss-craft-excl-desc">{item.detail}</p>
                    </div>
                  ))}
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
                  alt="Artisanal small-batch makhana slow roasting in a traditional brass kadhai with spices."
                  src={ASSETS.aboutHomeLeft}
                  loading="lazy"
                  className="content-image _100 cover"
                />
              </div>
              <div className="heading-text-box about-home">
                <h2
                  scroll=""
                  text-split=""
                  words-slide-up=""
                  duration="0.3"
                  className="h2-main-heading home-about"
                >
                  Our journey began in the lotus ponds of Mithila, bringing India’s purest crunch to
                  modern everyday snacking.
                </h2>
                <div className="text-box">
                  <p delay="0.2" fade-up="" duration="0.3" className="paragraph">
                    Eats nRoots was born with one simple mission: turn humble slow-roasted fox
                    nuts into an irresistible snack you reach for over fried chips. Direct-sourced,
                    cleanly seasoned, and sealed crisp for every craving.
                  </p>
                  <AnimatedButton to="/about-01" label="About Us" delay="0.5" duration="0.4" fadeUp />
                </div>
              </div>
            </div>
            <div className="column about-right">
              <div delay="0.2" fade-up="" duration="0.3" className="image-wrapper about-right">
                <img
                  loading="lazy"
                  src={ASSETS.aboutHomeRight}
                  alt="Woman enjoying Himalayan pink salt makhana after morning yoga."
                  className="content-image _100 about-home"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Social Photo Marquee */}
      <section className="section">
        <div className="w-layout-blockcontainer container marquee-social w-container">
          <div className="w-layout-grid heading-grid padding-for-full-width flex-vertical-left">
            <div className="grid-block ss-grid-home-marquee-title">
              <div className="text-box flavor-slider-text-box">
                <h2
                  scroll=""
                  text-split=""
                  words-slide-up=""
                  duration="0.3"
                  className="h2-main-heading"
                >
                  Crunch With Us
                </h2>
              </div>
            </div>
            <div className="grid-block auto-right ss-grid-home-marquee-social">
              <div className="marquee-social-icons">
                <div duration="0.4" fade-up="" stagger="0.3" className="social-group marquee">
                  {ASSETS.socialIcons.map((icon) => (
                    <Link
                      key={icon.alt}
                      to={icon.to}
                      aria-label={icon.alt}
                      className="social-link w-inline-block"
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

          <div className="marquee-main-content-contain press">
            <div className="marquee-horizontal-wrap alternate ss-marquee-track">
              {[0, 1].map((panel) => (
                <div key={panel} className="marquee-horizontal-panel-alternate-01">
                  {ASSETS.socialMarqueePhotos.map((photo, idx) => (
                    <div key={`${panel}-${idx}`} className="marquee-image-bottom-wrapper">
                      <div className="marquee-image-wrapper home">
                        <img
                          loading="lazy"
                          src={photo.src}
                          alt={photo.alt}
                          className="marquee-image _100"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

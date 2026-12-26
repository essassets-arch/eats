import { useState } from 'react';
import { ASSETS } from '../content/assets';
import { ABOUT_STATS, ABOUT_TIMELINE } from '../content/siteData';
import { useGsapAnimations } from '../hooks/useGsapAnimations';
import { PageShell } from '../components/PageShell';
import { FaqSection } from '../components/FaqSection';
import { SliderArrowLeftIcon, SliderArrowRightIcon } from '../components/Icons';

export function About01Page() {
  useGsapAnimations('about-01');
  const [timelineIdx, setTimelineIdx] = useState(0);

  const prevSlide = () =>
    setTimelineIdx((prev) => (prev - 1 + ABOUT_TIMELINE.length) % ABOUT_TIMELINE.length);
  const nextSlide = () => setTimelineIdx((prev) => (prev + 1) % ABOUT_TIMELINE.length);

  return (
    <PageShell
      title="Our Story — Eats nRoots"
      description="Learn the story behind Eats nRoots, our direct Mithila farm partnerships, and our commitment to slow-roasted, palm-oil-free fox nuts."
      animateNavOnLoad
    >
      {/* Section 1: Our Story Hero */}
      <section className="section overflows-hidden about-01-hero">
        <div className="w-layout-blockcontainer container about-01-hero w-container">
          <div className="content-wrapper about-01-hero">
            <div className="heading-container large-sub">
              <h1
                delay="0.3"
                text-split=""
                words-slide-up=""
                page-load=""
                duration="0.3"
                className="h1-heading-main large-sub"
              >
                Our Story
              </h1>
            </div>
          </div>
          <div page-load="" slide-up="" duration="0.3" className="image-wrapper about-01-hero">
            <img
              src={ASSETS.aboutHero4Packs}
              loading="eager"
              alt="Four flavors of Eats nRoots stand-up pouches surrounded by roasted fox nuts."
              className="content-image _100"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Dark Brown Intro Card + 4 Stats */}
      <section className="section overflows-hidden">
        <div className="w-layout-blockcontainer container about-01-intro w-container">
          <div className="content-wrapper about-01-intro">
            <div className="w-layout-grid heading-grid about-intro">
              <div className="grid-block ss-grid-about-intro-h2">
                <div className="text-box">
                  <h2 duration="0.3" fade-up="" className="h2-main-heading about-intro">
                    Our journey began around a brass kadhai in a family kitchen, roasting Mithila
                    fox nuts with real spices.
                  </h2>
                </div>
              </div>
              <div className="grid-block ss-grid-about-intro-p">
                <div duration="0.4" fade-up="" className="text-box">
                  <p className="paragraph">
                    Eats nRoots started with a simple frustration—supermarket snacks were either
                    drenched in palm oil or completely tasteless. What began as small home-roasted
                    batches shared with neighbors grew into direct partnerships across Bihar’s
                    finest lotus-seed farms.
                  </p>
                </div>
              </div>
            </div>

            <div duration="0.3" stagger="0.1" fade-up="" className="w-layout-grid grid-feature-content">
              {ABOUT_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={
                    idx === ABOUT_STATS.length - 1
                      ? 'feature-tile stats no-border-right'
                      : 'feature-tile stats'
                  }
                >
                  <div className="feature-tile-content stats">
                    <div className="stat-info-holder stats">
                      <div className="stat-number large">{stat.number}</div>
                      <div className="text-box">
                        <p>{stat.label}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Community Split */}
      <section className="section overflows-hidden">
        <div className="w-layout-blockcontainer container about-content-01 w-container">
          <div className="content-wrapper about-01-content">
            <div className="column about-01-contet-left">
              <div className="image-wrapper about-content-01">
                <img
                  src={ASSETS.aboutCommunity}
                  loading="lazy"
                  alt="Friends sharing roasted Eats nRoots pouches outdoors"
                  className="content-image _100"
                />
              </div>
            </div>
            <div className="column about-01-contet-right">
              <div className="heading-text-box subscribe-home-02">
                <h2
                  scroll=""
                  text-split=""
                  words-slide-up=""
                  duration="0.3"
                  className="h2-main-heading two-column-size"
                >
                  Rooted in Mithila, Crafted for Everyday India
                </h2>
                <div className="text-box home-sub">
                  <p delay="0.3" fade-up="" duration="0.3" className="paragraph">
                    Every pouch honors centuries-old Indian harvesting skill while meeting modern
                    nutrition standards. We work directly with farming families, grade every jumbo
                    kernel by hand, and slow-roast for pure snap without shortcuts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Craft Timeline Carousel */}
      <section className="section overflows-hidden">
        <div className="w-layout-blockcontainer container timeline w-container">
          <div className="w-layout-grid heading-grid tablet-flex-vetical-left home-02-drinks">
            <div className="grid-block ss-grid-slider-title">
              <div className="text-box timeline">
                <h2
                  scroll=""
                  text-split=""
                  words-slide-up=""
                  duration="0.3"
                  className="h2-main-heading timeline"
                >
                  From Pond to Pouch
                </h2>
              </div>
            </div>
          </div>

          <div className="timeline-slider w-slider" role="region" aria-label="Eats nRoots roasting journey">
            <div className="testimonial-mask-overflow w-slider-mask">
              <div
                className="ss-slider-track"
                style={{ transform: `translate3d(-${timelineIdx * 100}%, 0, 0)` }}
              >
                {ABOUT_TIMELINE.map((item) => (
                  <div key={item.title} className="timeline-slide w-slide ss-slider-slide">
                    <div className="timeline-card-content timeline-slider">
                      <div className="text-box">
                        <h3 className="about-year-large">{item.title}</h3>
                      </div>
                      <div className="timeline-slider-bottom">
                        <div className="timeline-sub-para about-01">
                          <p className="timeline-sub-paragraph">{item.body}</p>
                        </div>
                        <div className="timeline-image-wrapper timeline-slider">
                          <img
                            className="timeline-content-image _100-full absolute-cover"
                            src={item.image}
                            alt={item.title}
                            decoding="async"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              aria-label="Previous craft stage"
              className="timeline-arrow w-slider-arrow-left"
              onClick={prevSlide}
            >
              <div className="icon-regular w-embed">
                <SliderArrowLeftIcon />
              </div>
            </button>

            <button
              type="button"
              aria-label="Next craft stage"
              className="timeline-right-arrow right w-slider-arrow-right"
              onClick={nextSlide}
            >
              <div className="icon-regular w-embed">
                <SliderArrowRightIcon />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Section 5: Founder Quote + 4 Tilted Polaroids */}
      <section className="section overflow-hidden">
        <div className="w-layout-blockcontainer container quote-about w-container">
          <div scale-bounce="" duration="0.4" className="image-wrapper poloroid-02">
            <img
              loading="lazy"
              src={ASSETS.aboutPolaroids[1]}
              alt="Relaxing with slow-roasted Peri Peri makhana."
              className="content-image _100"
            />
          </div>
          <div scale-bounce="" duration="0.4" className="image-wrapper poloroid-04">
            <img
              loading="lazy"
              src={ASSETS.aboutPolaroids[3]}
              alt="Enjoying crunchy makhana outdoors in morning sunlight."
              className="content-image _100"
            />
          </div>
          <div scale-bounce="" duration="0.4" className="image-wrapper poloroid-03">
            <img
              alt="Friends sharing roasted fox nuts at an outdoor cafe."
              src={ASSETS.aboutPolaroids[2]}
              loading="lazy"
              className="content-image _100"
            />
          </div>
          <div duration="0.4" scale-bounce="" className="image-wrapper poloroid-01">
            <img
              loading="lazy"
              src={ASSETS.aboutPolaroids[0]}
              alt="Clean midday snacking with Eats nRoots at a desk."
              className="content-image _100"
            />
          </div>

          <div className="content-wrapper quote-about">
            <div className="text-box-04 quote">
              <div className="eyebrow-title-wrapper">
                <div duration="0.3" fade-up="" className="quote-top-eyebrow">
                  A note from our founder
                </div>
              </div>
            </div>
            <div className="text-box">
              <p delay="0.2" fade-up="" duration="0.3" className="quote-about-text-block quote-about">
                “Makhana has nourished Indian kitchens for centuries—it never needed deep frying or
                chemical dust to taste extraordinary. Slow roasting, jumbo kernels, and honest whole
                spices do all the work.”
              </p>
            </div>
            <div delay="0.3" fade-up="" duration="0.4" className="text-box-04 founder-bottom">
              <div className="founder-text-block">Arjun Verma</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: FAQ */}
      <FaqSection containerClass="about-page-faq" />
    </PageShell>
  );
}

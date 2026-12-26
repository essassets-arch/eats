import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../content/assets';
import { getFlavorSliderProducts } from '../content/products';
import { SliderArrowLeftIcon, SliderArrowRightIcon } from './Icons';

export function FlavorSlider() {
  const products = getFlavorSliderProducts();
  const [index, setIndex] = useState(0);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % products.length);
  };

  return (
    <section className="section overflows-hidden">
      <div className="w-layout-blockcontainer container home-02-intro-image-one home-02-slider w-container">
        <div className="w-layout-grid heading-grid tablet-flex-vetical-left home-02-drinks">
          <div className="grid-block ss-grid-slider-title">
            <div className="text-box intro-sub">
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
        </div>

        <div className="flavor-slider w-slider" role="region" aria-label="Makhana flavor lineup slider">
          <div className="flavor-slide-mask w-slider-mask">
            <div
              className="ss-slider-track"
              style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
            >
              {products.map((product) => (
                <div key={product.slug} className="flavor-slide w-slide ss-slider-slide">
                  <div className="collection-list-wrapper products-home-02 w-dyn-list">
                    <div role="list" className="collection-list product-home-02 w-dyn-items">
                      <div role="listitem" className="collection-item product-item-02 w-dyn-item">
                        <Link
                          to={`/product/${product.slug}`}
                          className="product-box-container w-inline-block"
                        >
                          <div
                            style={{ backgroundColor: product.sliderBg }}
                            className="product-wrapper lightest-brown"
                          >
                            <div className="product-top">
                              <h3
                                className={
                                  product.sliderTitleDark
                                    ? 'h3-heading product-title brown'
                                    : 'h3-heading product-title _02'
                                }
                              >
                                {product.name}
                              </h3>
                            </div>
                            <div className="product-image-content">
                              <div className="image-wrapper coffee-splash _02">
                                <img
                                  loading="lazy"
                                  src={ASSETS.crunchBurstCard}
                                  alt="Roasted makhana crunch and spice burst."
                                  className="content-image _100 cover"
                                />
                              </div>
                              <div className="image-wrapper can-product _02">
                                <img
                                  src={product.pouchImage}
                                  loading="lazy"
                                  alt={`${product.name} roasted makhana pouch`}
                                  className="content-image _100 cover"
                                />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            aria-label="Previous flavor"
            className="flavor-slider-arrow-left w-slider-arrow-left"
            onClick={handlePrev}
          >
            <div className="icon-regular w-embed">
              <SliderArrowLeftIcon />
            </div>
          </button>

          <button
            type="button"
            aria-label="Next flavor"
            className="flavor-slider-arrow-right right w-slider-arrow-right"
            onClick={handleNext}
          >
            <div className="icon-regular w-embed">
              <SliderArrowRightIcon />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

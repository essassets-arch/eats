import { ASSETS } from '../content/assets';
import { PRODUCTS } from '../content/products';
import { useGsapAnimations } from '../hooks/useGsapAnimations';
import { PageShell } from '../components/PageShell';
import { ProductCard } from '../components/ProductCard';

export function AllProductsPage() {
  useGsapAnimations('all-products', { enableCanFloat: true });

  return (
    <PageShell
      title="All Flavors — Eats nRoots"
      description="Shop all 6 slow-roasted Mithila makhana flavors: Peri Peri, Himalayan Pink Salt, Cream & Onion, Pudina Mint, Tangy Tomato, and Cheese & Herbs."
    >
      <section className="section collections-hero">
        <div className="w-layout-blockcontainer container hero-sub-cms general w-container">
          <div className="text-box-container center-aligned auto">
            <div className="text-box">
              <h1 className="h1-heading-main admin">All Flavors</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="section overflow-hidden">
        <div className="w-layout-blockcontainer container home-product w-container">
          <div duration="0.4" fade-up="" className="content-wrapper home-product">
            <div className="column drinks-left">
              <div className="image-wrapper drinks-left">
                <img
                  loading="lazy"
                  src={ASSETS.snacksLeftEditorial}
                  alt="Young man relaxing indoors enjoying slow-roasted Eats nRoots fox nuts"
                  className="content-image _100 cover"
                />
              </div>
            </div>

            <div className="column drinks-right">
              <div className="collection-list-wrapper products-home w-dyn-list">
                <div role="list" className="collection-list product-home w-dyn-items">
                  {PRODUCTS.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

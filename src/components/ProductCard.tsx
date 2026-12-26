import { Link } from 'react-router-dom';
import { ASSETS } from '../content/assets';
import { formatPriceInr, Product } from '../content/products';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div role="listitem" className="collection-item product-item w-dyn-item">
      <Link to={`/product/${product.slug}`} className="product-box-container w-inline-block">
        <div className="product-wrapper">
          <div className="product-box-top">
            <div className="best-seller-badge-container">
              <div
                className={
                  product.isBestSeller
                    ? 'best-seller-badge'
                    : 'best-seller-badge w-condition-invisible'
                }
              >
                <div>Best Seller</div>
              </div>
            </div>
            <div className="price-holder">
              <div className="price-inner">
                <div>{formatPriceInr(product.pricePaise)}</div>
              </div>
            </div>
          </div>

          <div className="image-wrapper coffee-splash">
            <img
              loading="lazy"
              src={ASSETS.crunchBurstCard}
              alt="Burst of roasted makhana lotus seeds and spices."
              className="content-image _100 cover"
            />
          </div>

          <div className="image-wrapper can-product">
            <img
              src={product.pouchImage}
              loading="lazy"
              alt={`${product.name} roasted makhana pouch`}
              className="content-image _100 cover"
            />
          </div>

          <div className="image-wrapper product-shadow">
            <img
              loading="lazy"
              src={ASSETS.productFloorShadow}
              alt=""
              className="content-image _100 cover"
            />
          </div>
        </div>

        <div className="product-bottom">
          <h3 className="h3-heading product-title">{product.name}</h3>
          <div className="circle-container product">
            <img src={ASSETS.angledArrow} loading="lazy" alt="" className="angled-arrow _01" />
          </div>
        </div>
      </Link>
    </div>
  );
}

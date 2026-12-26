import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPriceInr } from '../content/products';
import { CartCloseIcon } from './Icons';

export function CartDrawer() {
  const { items, isOpen, subtotalPaise, closeCart, updateQuantity, removeItem, clearCart } =
    useCart();
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'review' | 'complete'>('cart');
  const [orderNumber, setOrderNumber] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setCheckoutStep('cart');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const handlePlaceOrder = () => {
    const num = `ENR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(num);
    clearCart();
    setCheckoutStep('complete');
  };

  return (
    <div
      className="w-commerce-commercecartcontainerwrapper w-commerce-commercecartcontainerwrapper--cartType-rightSidebar cart-wrapper ss-cart-open"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Your Cart"
        className="w-commerce-commercecartcontainer cart-container"
      >
        <div className="w-commerce-commercecartheader cart-top-header">
          <div className="text-block-02">
            {checkoutStep === 'review'
              ? 'Order Summary'
              : checkoutStep === 'complete'
                ? 'Order Confirmed'
                : 'Your Cart'}
          </div>
          <button
            type="button"
            className="w-commerce-commercecartcloselink close-button w-inline-block"
            aria-label="Close cart"
            onClick={closeCart}
          >
            <CartCloseIcon />
          </button>
        </div>

        <div className="w-commerce-commercecartformwrapper cart-form-wrapper">
          {checkoutStep === 'complete' ? (
            <div className="ss-checkout-panel">
              <div className="ss-checkout-success">
                <div className="ss-checkout-order-id">Order {orderNumber}</div>
                <p className="paragraph no-margin">
                  Thanks for crunching with Eats nRoots. Your fresh slow-roasted pouches are
                  queued for dispatch from our roastery.
                </p>
              </div>
              <button
                type="button"
                className="w-commerce-commercecartcheckoutbutton checkout-button-02"
                onClick={closeCart}
              >
                Continue Shopping
              </button>
            </div>
          ) : checkoutStep === 'review' ? (
            <div className="ss-checkout-panel">
              <div className="ss-checkout-summary">
                {items.map((item) => (
                  <div key={item.slug} className="ss-checkout-row">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>{formatPriceInr(item.pricePaise * item.quantity)}</span>
                  </div>
                ))}
                <div className="ss-checkout-row ss-checkout-total">
                  <span>Total</span>
                  <span>{formatPriceInr(subtotalPaise)}</span>
                </div>
              </div>
              <button
                type="button"
                className="w-commerce-commercecartcheckoutbutton checkout-button-02"
                onClick={handlePlaceOrder}
              >
                Place Order ({formatPriceInr(subtotalPaise)})
              </button>
              <button
                type="button"
                className="remove-button-wrapper"
                onClick={() => setCheckoutStep('cart')}
              >
                <div className="remove-text">← Back to Cart</div>
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="w-commerce-commercecartemptystate">
              <div aria-label="This cart is empty" aria-live="polite">
                No items found.
              </div>
            </div>
          ) : (
            <form
              className="w-commerce-commercecartform"
              onSubmit={(e) => {
                e.preventDefault();
                setCheckoutStep('review');
              }}
            >
              <div className="w-commerce-commercecartlist cart-list">
                {items.map((item) => (
                  <div key={item.slug} className="w-commerce-commercecartitem cart-item">
                    <div className="cart-thumbail-image-wrapper">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-commerce-commercecartitemimage content-image cart-thumbail"
                      />
                    </div>
                    <div className="w-commerce-commercecartiteminfo cart-content-wrapper">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="w-commerce-commercecartproductname cart-product-title"
                      >
                        {item.name}
                      </Link>
                      <div className="cart-price-text">{formatPriceInr(item.pricePaise)}</div>
                      <button
                        type="button"
                        className="remove-button-wrapper w-inline-block"
                        aria-label={`Remove ${item.name} from cart`}
                        onClick={() => removeItem(item.slug)}
                      >
                        <div className="remove-text">Remove</div>
                      </button>
                    </div>
                    <input
                      aria-label={`Quantity for ${item.name}`}
                      className="w-commerce-commercecartquantity cart-inner-quantity"
                      required
                      inputMode="numeric"
                      type="number"
                      min={1}
                      max={99}
                      name={`quantity-${item.slug}`}
                      autoComplete="off"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.slug, parseInt(e.target.value, 10))}
                    />
                  </div>
                ))}
              </div>

              <div className="w-commerce-commercecartfooter cart-footer">
                <div aria-live="polite" aria-atomic="true" className="w-commerce-commercecartlineitem">
                  <div className="text-block-02">Subtotal</div>
                  <div className="w-commerce-commercecartordervalue cart-price-text">
                    {formatPriceInr(subtotalPaise)}
                  </div>
                </div>
                <div className="checkout-actions">
                  <button
                    type="submit"
                    className="w-commerce-commercecartcheckoutbutton checkout-button-02"
                  >
                    Continue to Checkout
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

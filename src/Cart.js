import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext';
import './Cart.css';

export default function Cart() {
  const { cart, removeFromCart } = useCart();
  const [coupon, setCoupon] = useState('');

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    alert('Checkout functionality coming soon!');
  };

  const handleApplyCoupon = () => {
    if (coupon) {
      alert(`Coupon "${coupon}" applied!`);
      setCoupon('');
    }
  };

  return (
    <section className="cart-page">
      <div className="cart-container">
        <h1>+ Card</h1>

        {cart.length === 0 ? (
          <p className="empty">Your cart is empty</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.img} alt={item.name} className="cart-img" />
                  
                  <div className="item-info">
                    <h3>{item.name}</h3>
                    <p>${item.price.toFixed(3)}</p>
                  </div>

                  <div className="item-qty">Qty:{item.qty}</div>

                  <button 
                    className="delete-btn" 
                    onClick={() => removeFromCart(item.id)}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-bottom">
              <div className="total-row">
                <span className="total-label">Total</span>
                <span className="colon">:</span>
                <span className="total-price">${total.toFixed(3)}</span>
                <button className="checkout-btn" onClick={handleCheckout}>
                  Checkout
                </button>
              </div>

              <div className="coupon-row">
                <input 
                  type="text" 
                  placeholder="Coupon Code" 
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="coupon-input"
                />
                <button className="apply-btn" onClick={handleApplyCoupon}>
                  Apply Coupon
                </button>
              </div>

              <div className="back-row">
                <Link to="/" className="back-btn">
                  ← Back To Shopping
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, changeQuantity, removeFromCart, grandTotal, itemCount } = useCart()
  return (
    <section className="cart-page">
      <div className="section-heading"><div><span className="eyebrow">YOUR PICKS</span><h1>Your shopping bag</h1></div><span>{itemCount} items</span></div>
      {cart.length === 0 ? (
        <div className="empty-cart"><div className="empty-icon">♡</div><h2>Your bag is taking a little break.</h2><p>Find something you love and it will show up here.</p><Link to="/" className="button button-dark">Continue shopping</Link></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(item => (
              <article className="cart-item" key={item.id}>
                <div className="cart-thumb"><img src={item.image} alt={item.title} /></div>
                <div className="cart-item-info"><span className="category-label">{item.category}</span><h3>{item.title}</h3><strong>${item.price.toFixed(2)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button></div>
                <div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => changeQuantity(item.id, -1)}>−</button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={() => changeQuantity(item.id, 1)}>+</button></div>
                <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
              </article>
            ))}
          </div>
          <aside className="order-summary"><span className="eyebrow">SUMMARY</span><h2>Order total</h2><div className="summary-line"><span>Items ({itemCount})</span><span>${grandTotal.toFixed(2)}</span></div><div className="summary-line"><span>Shipping</span><span>Free</span></div><div className="summary-total"><span>Total</span><strong>${grandTotal.toFixed(2)}</strong></div><button className="button button-dark checkout-button" onClick={() => window.alert('Demo project: checkout is not connected to a payment service.')}>Continue to checkout</button><Link to="/" className="continue-link">← Continue shopping</Link></aside>
        </div>
      )}
    </section>
  )
}
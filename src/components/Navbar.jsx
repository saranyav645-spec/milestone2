import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { itemCount } = useCart()
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand"><span className="brand-mark">S</span> shopnest</Link>
        <nav>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Shop</NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-link active cart-link' : 'nav-link cart-link'}>
            Cart <span className="cart-count">{itemCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct } from '../api/products'
import { useCart } from '../context/CartContext'
import Loader from '../components/Loader'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    let active = true
    setLoading(true); setError('')
    getProduct(id).then(item => { if (active) setProduct(item) })
      .catch(err => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])

  if (loading) return <Loader />
  if (error || !product) return <div className="state-box error-box">{error || 'Product not found.'}<p><Link to="/">Back to shop</Link></p></div>

  return (
    <section className="details-page">
      <Link to="/" className="back-link">← Back to collection</Link>
      <div className="details-layout">
        <div className="details-image"><img src={product.image} alt={product.title} /></div>
        <div className="details-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price">${product.price.toFixed(2)}</div>
          <button className="button button-dark" onClick={() => addToCart(product)}>Add to cart</button>
          <p className="shipping-note">A lovely choice, ready to make your day.</p>
        </div>
      </div>
    </section>
  )
}
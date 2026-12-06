import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'
import { getCategories, getProducts } from '../api/products'

export default function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('featured')

  useEffect(() => {
    let active = true
    Promise.all([getProducts(), getCategories()])
      .then(([items, groups]) => {
        if (active) { setProducts(items); setCategories(groups) }
      })
      .catch(err => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const visibleProducts = useMemo(() => {
    let result = products.filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'all' || product.category === category)
    )
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price)
    return result
  }, [products, search, category, sort])

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">THE EVERYDAY EDIT</span>
          <h1>Good finds.<br /><em>Better days.</em></h1>
          <p>Thoughtful picks for your everyday life. Explore the collection and find your next favourite.</p>
          <a className="button button-dark hero-button" href="#products">Explore collection <span>↘</span></a>
        </div>
        <div className="hero-art" aria-label="Decorative shopping illustration">
          <div className="art-circle circle-one" />
          <div className="art-circle circle-two" />
          <div className="art-bag"><span>your<br />next<br /><b>find.</b></span></div>
          <span className="art-spark">✳</span><span className="art-dot">✦</span>
        </div>
      </section>

      <section id="products" className="catalog-section">
        <div className="section-heading">
          <div><span className="eyebrow">CURATED FOR YOU</span><h2>Shop the collection</h2></div>
          <p>{products.length ? `${products.length} pieces to explore` : 'A little something for everyone'}</p>
        </div>
        <div className="filters">
          <label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…" /></label>
          <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map(item => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
          </select>
        </div>
        {loading && <Loader />}
        {error && <div className="error-box"><strong>Oops!</strong><p>{error}</p><button className="button button-outline" onClick={() => window.location.reload()}>Try again</button></div>}
        {!loading && !error && visibleProducts.length === 0 && <div className="state-box">No products match your search. Try another keyword or category.</div>}
        {!loading && !error && <div className="product-grid">{visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}</div>}
      </section>
    </>
  )
}
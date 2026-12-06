import { Link } from 'react-router-dom'

export default function NotFound() {
  return <div className="not-found"><span className="eyebrow">404 — WRONG TURN</span><h1>This page wandered off.</h1><p>Let's get you back to the good finds.</p><Link className="button button-dark" to="/">Back to shop</Link></div>
}
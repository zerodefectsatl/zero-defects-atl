// Small top-right nav on inner pages (the homepage has its own Navbar).
export default function TopNav() {
  return (
    <nav className="tile-topnav" aria-label="Main">
      <a href="/services">Services</a>
      <a href="/guides">Guides</a>
      <a href="/gallery" className="tile-topnav__opt">Gallery</a>
      <a href="/reviews" className="tile-topnav__opt">Reviews</a>
      <a href="tel:+14044063355" className="tile-topnav__call">Call<span className="tile-topnav__num"> 404-406-3355</span></a>
    </nav>
  )
}

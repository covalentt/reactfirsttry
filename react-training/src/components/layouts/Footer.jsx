 
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-2xl font-semibold tracking-[0.18em] text-slate-950" style={{ fontFamily: 'Georgia, serif' }}>
            Harrington &amp; Cole
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
            A polished landing experience built for clarity, credibility, and fast navigation across the site.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-950">Quick links</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600">
            <Link to="/" className="transition hover:text-slate-950">Home</Link>
            <Link to="/about" className="transition hover:text-slate-950">About us</Link>
            <Link to="/service" className="transition hover:text-slate-950">Service</Link>
            <Link to="/contact" className="transition hover:text-slate-950">Contact us</Link>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-950">Contact</h2>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            hello@harringtoncole.com
            <br />
            +1 (555) 019-2026
          </p>
        </div>
      </div>

      <div className="border-t border-slate-200 px-6 py-4 text-center text-xs tracking-[0.2em] text-slate-500 lg:px-8">
        © 2026 Harrington &amp; Cole. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
import { Link } from 'react-router-dom'
import MyCarousel from '../components/MyCarousel'

const Homepage = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
      <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">Welcome</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-slate-950 md:text-6xl" style={{ fontFamily: 'Georgia, serif' }}>
            A professional landing page with a clean header, footer, and carousel.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            This home page keeps the app focused on the components you actually need: a reusable header, a polished footer, and a carousel powered by its own library.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Read about us
            </Link>
            <a
              href="#carousel"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-950 hover:text-slate-950"
            >
              View carousel
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ['01', 'Clear navigation'],
              ['02', 'Reusable layout'],
              ['03', 'Library-driven carousel'],
            ].map(([index, label]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">{index}</p>
                <p className="mt-3 text-sm font-medium text-slate-700">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="carousel">
          <MyCarousel />
        </div>
      </section>
    </div>
  )
}

export default Homepage
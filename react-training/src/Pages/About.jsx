import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
      <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">About us</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-slate-950 md:text-6xl" style={{ fontFamily: 'Georgia, serif' }}>
            About our store.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            We keep things modern, neat, and customer-friendly. Our store is designed to show quality products with a calm layout, clear typography, and a premium feel across every page.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Back to home
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
          <img src={'asdf.png'} alt="Store showcase" className="h-full w-full object-cover" />
        </div>
      </section>
    </div>
  )
}

export default About
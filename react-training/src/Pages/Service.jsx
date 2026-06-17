import { Link } from 'react-router-dom'
import serviceImage from '../assets/asdf.png'

const services = [
  {
    title: 'Store styling',
    text: 'Premium visual presentation for your products, banners, and collections.',
  },
  {
    title: 'Product showcase',
    text: 'Clean cards and image-led sections that help visitors scan quickly.',
  },
  {
    title: 'Responsive design',
    text: 'Layouts that stay sharp on desktop, tablet, and mobile without losing structure.',
  },
  {
    title: 'Brand visuals',
    text: 'Consistent image treatment and typography across the storefront.',
  },
  {
    title: 'Fast browsing',
    text: 'Simple navigation that helps customers move through the site smoothly.',
  },
  {
    title: 'Polished UI',
    text: 'Professional card depth, spacing, and contrast for a modern storefront look.',
  },
]

const Service = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
      <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">Service</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-slate-950 md:text-6xl" style={{ fontFamily: 'Georgia, serif' }}>
            Services services.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            Six polished service cards laid out in a responsive grid, each with the same image style and a premium card effect.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Contact us
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group overflow-hidden rounded-[1.6rem] border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_65px_rgba(15,23,42,0.14)]"
            >
              <div className="h-44 overflow-hidden">
                <img src={serviceImage} alt={service.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">{service.title}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{service.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Service
import { Carousel } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'




const slides = [
    {
        image: 'asdf.png',
        title: 'Elegant digital experiences',
        text: 'A polished hero section built around the carousel library and the cat image asset.',
    },
    {
        image: 'asdf.png',
        title: 'Structured with React',
        text: 'Keep pages focused and reusable by composing the header, footer, and route shell once.',
    },
    {
        image: 'asdf.png',
        title: 'Powered by Vite',
        text: 'Fast refresh and a lightweight build keep the training app responsive while you iterate.',
    },
]

const MyCarousel = () => {
    return (
        <div className="overflow-hidden rounded-[2rem] border border-white/50 bg-slate-900 shadow-2xl shadow-slate-950/10">
            <Carousel
                autoPlay
                infiniteLoop
                interval={4500}
                showThumbs={false}
                showStatus={false}
                showIndicators
                swipeable
                emulateTouch
                stopOnHover
            >
                {slides.map((slide) => (
                    <div key={slide.title} className="relative h-[440px] bg-slate-900">
                        <img src={slide.image} alt={slide.title} className="h-full w-full object-cover opacity-90" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-8 text-left md:p-12">
                            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-white/90">
                                Featured
                            </span>
                            <h2 className="mt-4 max-w-xl text-3xl font-semibold text-white md:text-5xl" style={{ fontFamily: 'Georgia, serif' }}>
                                {slide.title}
                            </h2>
                            <p className="mt-4 max-w-lg text-sm leading-6 text-slate-200 md:text-base">
                                {slide.text}
                            </p>
                        </div>
                    </div>
                ))}
            </Carousel>
        </div>
    )
}

export default MyCarousel
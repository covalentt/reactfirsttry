const Contact = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
      <section className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <form className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)] lg:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">Contact us</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-950 md:text-5xl" style={{ fontFamily: 'Georgia, serif' }}>
            Send us a message.
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Use this form to ask about products, orders, or general support. We usually respond as quickly as possible.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Name
              <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400" type="text" placeholder="Your name" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Email
              <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400" type="email" placeholder="you@example.com" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700 sm:col-span-2">
              Subject
              <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400" type="text" placeholder="How can we help?" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700 sm:col-span-2">
              Message
              <textarea className="min-h-40 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400" placeholder="Write your message here..." />
            </label>
          </div>

          <button
            type="button"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Send message
          </button>
        </form>

        <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] lg:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">Need help?</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl" style={{ fontFamily: 'Georgia, serif' }}>
            We’re here to answer questions and guide your visit.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            Reach out for product information, store details, or anything else you need. The layout stays clean and easy to scan.
          </p>

          <div className="mt-8 grid gap-4 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Email: hello@harringtoncole.com</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Phone: +1 (555) 019-2026</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Hours: Mon-Fri, 9:00 AM - 6:00 PM</div>
          </div>
        </div>
      </section>

      <section className="mt-10 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
        <div className="border-b border-slate-200 px-6 py-4">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">Location map</p>
        </div>
        <iframe
          title="Store location"
          src="https://www.google.com/maps?q=New%20York&z=13&output=embed"
          className="h-[360px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  )
}

export default Contact
import BookingForm from "@/components/BookingForm";

export default function ContactPage() {
  return (
    <main className="bg-slate-950 text-slate-50">
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <span className="text-sm uppercase tracking-[0.35em] text-sky-300">Contact</span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Reserve your stay or ask our team.</h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Share your travel dates, special requests, or event needs. We will reply quickly and help make your stay seamless.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Call us</p>
                <a href="tel:+1234567890" className="mt-2 block text-lg font-semibold text-white hover:text-sky-300">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-sky-300">WhatsApp</p>
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block text-lg font-semibold text-white hover:text-sky-300"
                >
                  Start a chat
                </a>
              </div>
            </div>
            <div className="mt-10 rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Book with confidence</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">Flexible reservations, fast support.</h2>
              <ul className="mt-6 space-y-4 text-slate-300">
                <li>Flexible booking and transparent cancellation options.</li>
                <li>Direct access to our guest services team, 24/7.</li>
                <li>Trusted hospitality with local recommendations and concierge support.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-8">
            <BookingForm />
            <div className="overflow-hidden rounded-[2rem] border border-slate-800/90 bg-slate-950/80">
              <iframe
                title="Hotel location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.212796700697!2d-122.42177808468133!3d37.77928077975768!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808b0cb7e7d3%3A0x5f954ffd8a88a223!2sFinancial%20District%2C%20San%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                className="h-96 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

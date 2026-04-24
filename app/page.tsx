import Image from "next/image";
import Link from "next/link";
import { blogPosts, highlights, rooms, testimonials, galleryImages } from "@/lib/data";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";

const heroImage =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80";

export default function Home() {
  return (
    <main className="bg-slate-950 text-slate-50">
      <section className="relative overflow-hidden">
        <div className="relative h-[82vh] min-h-[620px] sm:h-[85vh] lg:h-[88vh]">
          <Image src={heroImage} alt="Ocean view hotel terrace" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-slate-950/65" />
          <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-6 sm:px-8">
            <div className="max-w-3xl space-y-6">
              <span className="inline-flex rounded-full bg-sky-400/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">
                Luxury boutique hotel
              </span>
              <h1 className="text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
                Escape to calm design, premium service, and stunning coastal views.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-200">
                Azure Shores blends modern comfort with thoughtful hospitality. Discover curated rooms, vibrant dining, and wellness experiences designed for relaxed travel.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link href="/services" className="inline-flex items-center justify-center rounded-full bg-sky-400 px-8 py-4 text-base font-semibold text-slate-950 transition hover:bg-sky-300">
                  Explore rooms
                </Link>
                <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-950/80 px-8 py-4 text-base font-semibold text-white transition hover:border-sky-300 hover:text-sky-300">
                  Book a stay
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-8 text-slate-200 shadow-xl shadow-slate-950/10">
              <h2 className="text-xl font-semibold text-white">{item.title}</h2>
              <p className="mt-4 text-slate-400 leading-7">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-8">
        <div className="flex flex-col gap-4 sm:items-center sm:justify-between sm:flex-row">
          <div>
            <span className="text-sm uppercase tracking-[0.35em] text-sky-300">Featured stays</span>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">Curated suites for every getaway.</h2>
          </div>
          <Link href="/services" className="text-sm font-semibold text-sky-300 transition hover:text-white">
            View all rooms →
          </Link>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {rooms.map((room) => (
            <ServiceCard key={room.id} room={room} />
          ))}
        </div>
      </section>

      <section className="bg-slate-900/80 py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <span className="text-sm uppercase tracking-[0.35em] text-sky-300">Guest reviews</span>
              <h2 className="text-4xl font-semibold tracking-tight text-white">What our guests say about Azure Shores.</h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Personalized hospitality, calm interiors, and memorable dining are the hallmarks of each stay.
              </p>
            </div>
            <div className="grid gap-6">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.name} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm uppercase tracking-[0.35em] text-sky-300">Latest insights</span>
            <h2 className="mt-4 text-4xl font-semibold text-white">Travel stories and hotel guides.</h2>
          </div>
          <Link href="/blog" className="text-sm font-semibold text-sky-300 transition hover:text-white">
            Read all articles →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <article key={post.slug} className="overflow-hidden rounded-[2rem] border border-slate-800/90 bg-slate-950/80 shadow-xl shadow-slate-950/10 transition hover:-translate-y-1">
              <div className="relative h-56 overflow-hidden">
                <Image src={post.image} alt={post.title} fill className="object-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="space-y-4 p-6">
                <div className="text-sm uppercase tracking-[0.35em] text-sky-300">{post.date}</div>
                <h3 className="text-2xl font-semibold text-white">{post.title}</h3>
                <p className="text-slate-300">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sky-300 transition hover:text-white">
                  Read article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm uppercase tracking-[0.35em] text-sky-300">Gallery</span>
            <h2 className="mt-4 text-4xl font-semibold text-white">A visual preview of your next stay.</h2>
          </div>
          <Link href="/about" className="text-sm font-semibold text-sky-300 transition hover:text-white">
            Learn more about us →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {galleryImages.map((image, index) => (
            <div key={`${image}-${index}`} className="overflow-hidden rounded-[2rem] bg-slate-900 h-72">
              <Image src={image} alt={`Hotel gallery ${index + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

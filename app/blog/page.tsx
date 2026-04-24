import Link from "next/link";
import { blogPosts } from "@/lib/data";

export default function BlogPage() {
  return (
    <main className="bg-slate-950 text-slate-50">
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
        <div className="max-w-3xl space-y-6">
          <span className="text-sm uppercase tracking-[0.35em] text-sky-300">Journal</span>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Stories from our hotel and travel guides.</h1>
          <p className="text-lg leading-8 text-slate-300">
            Explore thoughtful articles on design, wellness, and the best ways to travel with calm and comfort.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.slug} className="overflow-hidden rounded-[2rem] border border-slate-800/90 bg-slate-950/80 shadow-xl shadow-slate-950/20">
              <div className="relative h-64 overflow-hidden">
                <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-4 p-8">
                <div className="flex items-center justify-between text-sm uppercase tracking-[0.35em] text-sky-300">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-2xl font-semibold text-white">{post.title}</h2>
                <p className="text-slate-300">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sky-300 transition hover:text-white">
                  Read article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

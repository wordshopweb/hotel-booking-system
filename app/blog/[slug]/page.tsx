import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data";

type Props = {
  params: { slug: string };
};

export default function BlogSlugPage({ params }: Props) {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) {
    notFound();
  }

  return (
    <main className="bg-slate-950 text-slate-50">
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <Link href="/blog" className="text-sm text-sky-300 hover:text-white">
          ← Back to Journal
        </Link>
        <article className="mt-10 space-y-10">
          <div className="space-y-4">
            <span className="text-sm uppercase tracking-[0.35em] text-sky-300">{post.date}</span>
            <h1 className="text-5xl font-semibold leading-tight sm:text-6xl">{post.title}</h1>
            <p className="text-lg leading-8 text-slate-300">{post.excerpt}</p>
          </div>
          <div className="overflow-hidden rounded-[2rem] bg-slate-900">
            <img src={post.image} alt={post.title} className="h-[420px] w-full object-cover" />
          </div>
          <div className="prose prose-invert max-w-none text-slate-200">
            <p>{post.content}</p>
            <p>
              Our team carefully considers every detail, from the natural materials in the suites to the way light moves through public spaces. We want each journey to feel relaxed, elevated, and deeply personal.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}

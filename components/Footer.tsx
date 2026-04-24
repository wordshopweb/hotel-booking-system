import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Rooms", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Login", href: "/login" },
];

const services = ["Luxury suites", "Wellness spa", "Private dining", "Event planning"];

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/95 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:items-start">
        <div className="space-y-5">
          <span className="block text-xs uppercase tracking-[0.3em] text-sky-300">Azure Shores Hotel</span>
          <p className="max-w-md text-sm leading-6 text-slate-400">
            A premium hotel experience with modern design, elevated service, and curated travel stays.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-slate-400">
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
            <Link href="/services" className="transition hover:text-white">
              Rooms
            </Link>
            <Link href="/blog" className="transition hover:text-white">
              Blog
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-[0.3em] text-sky-300">Quick links</h3>
          <ul className="mt-6 space-y-3 text-sm text-slate-400">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-[0.3em] text-sky-300">Newsletter</h3>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Get travel inspiration, room offers, and booking updates delivered weekly.
          </p>
          <div className="mt-6">
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/70 px-6 py-8 text-sm text-slate-500 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Azure Shores Hotel. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="https://www.instagram.com" className="transition hover:text-white">
              Instagram
            </Link>
            <Link href="https://www.facebook.com" className="transition hover:text-white">
              Facebook
            </Link>
            <Link href="https://www.linkedin.com" className="transition hover:text-white">
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

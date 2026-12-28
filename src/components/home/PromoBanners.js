import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const banners = [
  {
    badge: "🔥 Deal of the Day",
    title: "Fresh Organic Fruits",
    text: "Get up to 40% off on selected organic fruits",
    offer: "40% OFF",
    link: { href: "/products", label: "Shop Now" },
    background: "from-emerald-500 to-emerald-700",
    linkColor: "text-emerald-700",
  },
  {
    badge: "✨ New Arrivals",
    title: "Exotic Vegetables",
    text: "Discover our latest collection of premium vegetables",
    offer: "25% OFF",
    link: { href: "/products?sort=-createdAt", label: "Explore Now" },
    background: "from-orange-400 to-rose-500",
    linkColor: "text-rose-600",
  },
];

export default function PromoBanners() {
  return (
    <section
      aria-label="Offers"
      className="container mx-auto grid gap-6 px-4 py-10 md:grid-cols-2"
    >
      {banners.map(({ badge, title, text, offer, link, background, linkColor }) => (
        <div
          key={title}
          className={`relative overflow-hidden rounded-2xl bg-linear-to-br p-8 text-white ${background}`}
        >
          <span className="absolute top-0 right-0 h-40 w-40 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10" />
          <span className="absolute bottom-0 left-0 h-32 w-32 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/10" />
          <div className="relative">
            <p className="mb-4 inline-block rounded-full bg-white/20 px-3 py-1 text-sm">
              {badge}
            </p>
            <h2 className="mb-2 text-2xl font-bold md:text-3xl">{title}</h2>
            <p className="mb-4 text-white/90">{text}</p>
            <p className="mb-6 text-3xl font-bold">{offer}</p>
            <Link
              href={link.href}
              className={`inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold transition-colors hover:bg-gray-100 ${linkColor}`}
            >
              {link.label}
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}

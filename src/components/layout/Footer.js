import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCreditCard,
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { CONTACT } from "./contact";

const socialLinks = [
  { icon: faFacebookF, label: "Facebook", href: "https://www.facebook.com" },
  { icon: faTwitter, label: "Twitter", href: "https://x.com" },
  { icon: faInstagram, label: "Instagram", href: "https://www.instagram.com" },
  { icon: faYoutube, label: "YouTube", href: "https://www.youtube.com" },
];

const accountLinks = [
  { href: "/profile", label: "My Account" },
  { href: "/profile/orders", label: "Order History" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/cart", label: "Shopping Cart" },
  { href: "/login", label: "Sign In" },
  { href: "/signup", label: "Create Account" },
];

const supportLinks = [
  { href: "/contact", label: "Contact Us" },
  { href: "/help", label: "Help Center" },
  { href: "/shipping", label: "Shipping Info" },
  { href: "/returns", label: "Returns & Refunds" },
  { href: "/profile/orders", label: "Track Order" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/cookies", label: "Cookie Policy" },
];

const paymentMethods = ["Visa", "Mastercard", "PayPal"];

const contactLinkClass =
  "flex items-center gap-3 transition-colors hover:text-primary-400";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function LinkColumn({ title, links }) {
  return (
    <div className="lg:col-span-2">
      <h2 className="mb-5 text-lg font-semibold">{title}</h2>
      <ul className="space-y-3 text-sm text-gray-400">
        {links.map(({ href, label }) => (
          <li key={label}>
            <Link href={href} className="transition-colors hover:text-primary-400">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function Footer({ categories }) {
  const year = await getCurrentYear();
  const shopLinks = [
    { href: "/products", label: "All Products" },
    { href: "/categories", label: "Categories" },
    { href: "/brands", label: "Brands" },
    ...categories.map(({ id, name }) => ({
      href: `/products?category=${id}`,
      label: name,
    })),
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto grid gap-8 px-4 py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
        <div className="text-sm text-gray-400 lg:col-span-4">
          <Link href="/" className="mb-6 inline-block rounded-lg bg-white px-4 py-2">
            <Image
              src="/freshcart-logo.svg"
              alt="FreshCart"
              width={160}
              height={31}
              className="h-8 w-auto"
            />
          </Link>
          <p className="mb-6 leading-relaxed">
            FreshCart is your one-stop destination for quality products. From
            fashion to electronics, we bring you the best brands at competitive
            prices with a seamless shopping experience.
          </p>
          <div className="mb-6 space-y-3">
            <a href={CONTACT.phoneHref} className={contactLinkClass}>
              <FontAwesomeIcon icon={faPhone} className="text-primary-500" />
              {CONTACT.phone}
            </a>
            <a href={CONTACT.emailHref} className={contactLinkClass}>
              <FontAwesomeIcon icon={faEnvelope} className="text-primary-500" />
              {CONTACT.email}
            </a>
            <p className="flex items-center gap-3">
              <FontAwesomeIcon icon={faLocationDot} className="text-primary-500" />
              {CONTACT.address}
            </p>
          </div>
          <ul className="flex items-center gap-3">
            {socialLinks.map(({ icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-base transition-colors hover:bg-primary-600 hover:text-white"
                >
                  <FontAwesomeIcon icon={icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <LinkColumn title="Shop" links={shopLinks} />
        <LinkColumn title="Account" links={accountLinks} />
        <LinkColumn title="Support" links={supportLinks} />
        <LinkColumn title="Legal" links={legalLinks} />
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-gray-400 md:flex-row">
          <p>© {year} FreshCart. All rights reserved.</p>
          <ul className="flex items-center gap-4">
            {paymentMethods.map((name) => (
              <li key={name} className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCreditCard} />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

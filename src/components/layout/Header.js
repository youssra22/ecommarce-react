import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faChevronDown,
  faHeadset,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { HeaderAccount, MobileAccount } from "./Account";
import CountBadge from "./CountBadge";
import MobileMenu from "./MobileMenu";

const navLinkClass =
  "font-medium text-gray-700 transition-colors hover:text-primary-600";
const dropdownLinkClass =
  "block px-4 py-2.5 text-gray-600 transition-colors hover:bg-primary-50 hover:text-primary-600";
const iconLinkClass =
  "group relative rounded-full p-2.5 transition-colors hover:bg-gray-100";
const iconClass =
  "text-xl text-gray-500 transition-colors group-hover:text-primary-600";

export default function Header({ categories }) {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 lg:h-[72px] lg:gap-8">
        <Link href="/" className="shrink-0">
          <Image
            src="/freshcart-logo.svg"
            alt="FreshCart"
            width={160}
            height={31}
            loading="eager"
            className="h-6 w-auto lg:h-8"
          />
        </Link>

        <Form action="/search" className="relative hidden max-w-2xl flex-1 lg:block">
          <input
            type="text"
            name="q"
            required
            aria-label="Search products"
            placeholder="Search for products, brands and more..."
            className="w-full rounded-full border border-gray-200 bg-gray-50/50 px-5 py-3 pr-12 text-sm transition-all focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-primary-700"
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} className="text-sm" />
          </button>
        </Form>

        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          <Link href="/" className={navLinkClass}>
            Home
          </Link>
          <Link href="/products" className={navLinkClass}>
            Shop
          </Link>
          <div className="group relative">
            <Link
              href="/categories"
              className={`flex items-center gap-1.5 py-2 ${navLinkClass}`}
            >
              Categories
              <FontAwesomeIcon
                icon={faChevronDown}
                className="text-[10px] transition-transform group-hover:rotate-180"
              />
            </Link>
            <div className="invisible absolute top-full left-0 pt-1 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="min-w-[200px] rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                <Link href="/categories" className={dropdownLinkClass}>
                  All Categories
                </Link>
                {categories.map(({ id, name }) => (
                  <Link
                    key={id}
                    href={`/products?category=${id}`}
                    className={dropdownLinkClass}
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link href="/brands" className={navLinkClass}>
            Brands
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-1 lg:gap-2">
          <Link
            href="/contact"
            className="mr-2 hidden items-center gap-2 border-r border-gray-200 pr-3 transition-opacity hover:opacity-80 lg:flex"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
              <FontAwesomeIcon icon={faHeadset} className="text-primary-600" />
            </span>
            <span className="text-xs">
              <span className="block text-gray-500">Support</span>
              <span className="block font-semibold text-gray-700">24/7 Help</span>
            </span>
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" className={iconLinkClass}>
            <FontAwesomeIcon icon={faHeart} className={iconClass} />
            <CountBadge list="wishlist" />
          </Link>
          <Link href="/cart" aria-label="Cart" className={iconLinkClass}>
            <FontAwesomeIcon icon={faCartShopping} className={iconClass} />
            <CountBadge list="cart" />
          </Link>
          <Suspense fallback={<span className="ml-2 hidden w-28 lg:block" />}>
            <HeaderAccount />
          </Suspense>
          <MobileMenu>
            <Suspense>
              <MobileAccount />
            </Suspense>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}

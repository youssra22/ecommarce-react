"use client";

import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faCartShopping,
  faHeadset,
  faHeart,
  faMagnifyingGlass,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/brands", label: "Brands" },
];

const rowClass =
  "flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-gray-700 transition-colors hover:bg-primary-50 hover:text-primary-600";

export default function MobileMenu({ children }) {
  const dialogRef = useRef(null);
  const close = () => dialogRef.current.close();

  function handleClick(event) {
    if (event.target === dialogRef.current || event.target.closest("a")) close();
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        onClick={() => dialogRef.current.showModal()}
        className="ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-primary-700 xl:hidden"
      >
        <FontAwesomeIcon icon={faBars} />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        onClick={handleClick}
        onSubmit={close}
        className="mr-0 ml-auto h-dvh max-h-none w-80 max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 backdrop:bg-black/50 starting:open:translate-x-full"
      >
        <div className="min-h-full pb-4">
          <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 p-4">
            <Image
              src="/freshcart-logo.svg"
              alt="FreshCart"
              width={160}
              height={31}
              className="h-8 w-auto"
            />
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>

          <div className="border-b border-gray-100 p-4">
            <Form action="/search" className="relative">
              <input
                type="text"
                name="q"
                required
                aria-label="Search products"
                placeholder="Search products..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-12 text-sm focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg bg-primary-600 text-white"
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} className="text-sm" />
              </button>
            </Form>
          </div>

          <nav aria-label="Mobile" className="space-y-1 p-4">
            {links.map(({ href, label }) => (
              <Link key={href} href={href} className={rowClass}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="mx-4 space-y-1 border-y border-gray-100 py-4">
            <Link href="/wishlist" className={rowClass}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-500">
                <FontAwesomeIcon icon={faHeart} />
              </span>
              Wishlist
            </Link>
            <Link href="/cart" className={rowClass}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <FontAwesomeIcon icon={faCartShopping} />
              </span>
              Cart
            </Link>
          </div>

          {children}

          <Link
            href="/contact"
            className="mx-4 mt-2 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 text-sm transition-colors hover:bg-primary-50"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600">
              <FontAwesomeIcon icon={faHeadset} />
            </span>
            <span>
              <span className="block font-semibold text-gray-700">Need Help?</span>
              <span className="block text-primary-600">Contact Support</span>
            </span>
          </Link>
        </div>
      </dialog>
    </>
  );
}

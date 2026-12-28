import Link from "next/link";

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="px-4 py-10 lg:py-16">
      <div className="mx-auto max-w-xl rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-10">
        <div className="mb-8 text-center">
          <p className="mb-3 text-3xl font-bold text-gray-800">
            <span className="text-primary-600">Fresh</span>Cart
          </p>
          <h1 className="mb-2 text-2xl font-bold text-gray-800">{title}</h1>
          <p className="text-gray-600">{subtitle}</p>
        </div>
        {children}
        <p className="mt-8 border-t border-gray-100 pt-6 text-center text-gray-600">
          {footer.text}{" "}
          <Link
            href={footer.href}
            className="font-semibold text-primary-600 hover:text-primary-700"
          >
            {footer.linkLabel}
          </Link>
        </p>
      </div>
    </div>
  );
}

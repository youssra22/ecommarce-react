import Link from "next/link";

const itemClass =
  "flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors";
const linkClass = `${itemClass} border-gray-200 bg-white text-gray-700 hover:border-primary-500 hover:text-primary-600`;

export default function Pagination({ page, pageCount, getHref }) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap justify-center gap-2">
      {page > 1 && (
        <Link href={getHref(page - 1)} className={linkClass}>
          Previous
        </Link>
      )}
      {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
        <Link
          key={number}
          href={getHref(number)}
          aria-label={`Page ${number}`}
          aria-current={number === page ? "page" : undefined}
          className={
            number === page
              ? `${itemClass} border-primary-600 bg-primary-600 text-white`
              : linkClass
          }
        >
          {number}
        </Link>
      ))}
      {page < pageCount && (
        <Link href={getHref(page + 1)} className={linkClass}>
          Next
        </Link>
      )}
    </nav>
  );
}

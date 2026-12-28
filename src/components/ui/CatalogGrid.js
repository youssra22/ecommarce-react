import Image from "next/image";
import Link from "next/link";

export default function CatalogGrid({ items, path, imageClassName }) {
  return (
    <ul className="container mx-auto grid grid-cols-2 gap-4 px-4 py-10 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
      {items.map(({ _id, name, image }) => (
        <li key={_id}>
          <Link
            href={`${path}/${_id}`}
            className="block rounded-2xl border border-gray-100 bg-white p-4 text-center font-bold shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:text-primary-600 hover:shadow-xl"
          >
            <span className="relative mb-4 block aspect-square overflow-hidden rounded-xl bg-gray-50">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                className={imageClassName}
              />
            </span>
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

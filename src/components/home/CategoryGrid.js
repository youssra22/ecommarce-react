import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { getCategories } from "@/services/catalog";
import SectionTitle from "./SectionTitle";

export default async function CategoryGrid() {
  const categories = await getCategories();

  return (
    <section className="container mx-auto px-4 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <SectionTitle text="Shop By" highlight="Category" />
        <Link
          href="/categories"
          className="font-medium text-primary-600 hover:text-primary-700"
        >
          View All Categories
          <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
        </Link>
      </div>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map(({ _id, name, image }) => (
          <li key={_id}>
            <Link
              href={`/categories/${_id}`}
              className="block rounded-lg bg-white p-4 text-center font-medium shadow-sm transition hover:shadow-md"
            >
              <Image
                src={image}
                alt=""
                width={80}
                height={80}
                className="mx-auto mb-3 h-20 w-20 rounded-full bg-primary-100 object-cover"
              />
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

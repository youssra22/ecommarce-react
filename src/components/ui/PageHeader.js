import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const gradients = {
  green: "from-primary-600 via-primary-500 to-primary-400",
  violet: "from-violet-600 via-violet-500 to-purple-400",
};

export default function PageHeader({
  title,
  subtitle,
  parents = [],
  icon,
  image,
  color = "green",
}) {
  return (
    <div className={`bg-linear-to-br text-white ${gradients[color]}`}>
      <div className="container mx-auto px-4 py-10 sm:py-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/80"
        >
          {[{ href: "/", label: "Home" }, ...parents].map(({ href, label }) => (
            <Fragment key={href}>
              <Link href={href} className="transition-colors hover:text-white">
                {label}
              </Link>
              <span aria-hidden="true" className="text-white/50">
                /
              </span>
            </Fragment>
          ))}
          <span aria-current="page" className="font-medium text-white">
            {title}
          </span>
        </nav>

        <div className="flex items-center gap-5">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 shadow-xl ring-1 ring-white/30">
            {image ? (
              <Image
                src={image}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
            ) : (
              <FontAwesomeIcon icon={icon} className="text-3xl" />
            )}
          </span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
            <p className="mt-1 text-white/90">{subtitle}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

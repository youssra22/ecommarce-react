import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBoxOpen } from "@fortawesome/free-solid-svg-icons";

export default function EmptyState({
  icon = faBoxOpen,
  title,
  text,
  href,
  linkLabel,
}) {
  return (
    <div className="py-20 text-center">
      <span className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
        <FontAwesomeIcon icon={icon} className="text-3xl text-gray-400" />
      </span>
      <h2 className="mb-2 text-lg font-bold">{title}</h2>
      <p className="mb-6 text-gray-500">{text}</p>
      <Link
        href={href}
        className="inline-block rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
      >
        {linkLabel}
      </Link>
    </div>
  );
}

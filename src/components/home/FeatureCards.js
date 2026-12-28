import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeadset,
  faRotateLeft,
  faShieldHalved,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";

const features = [
  {
    icon: faTruck,
    title: "Free Shipping",
    text: "On orders over 500 EGP",
    className: "bg-blue-50 text-blue-500",
  },
  {
    icon: faShieldHalved,
    title: "Secure Payment",
    text: "100% secure transactions",
    className: "bg-emerald-50 text-emerald-500",
  },
  {
    icon: faRotateLeft,
    title: "Easy Returns",
    text: "14-day return policy",
    className: "bg-orange-50 text-orange-500",
  },
  {
    icon: faHeadset,
    title: "24/7 Support",
    text: "Dedicated support team",
    className: "bg-purple-50 text-purple-500",
  },
];

export default function FeatureCards() {
  return (
    <section aria-label="Why shop with us" className="bg-gray-50 py-8">
      <ul className="container mx-auto grid gap-4 px-4 md:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon, title, text, className }) => (
          <li
            key={title}
            className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-md"
          >
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${className}`}
            >
              <FontAwesomeIcon icon={icon} className="text-xl" />
            </span>
            <div>
              <p className="text-sm font-semibold text-gray-800">{title}</p>
              <p className="text-xs text-gray-500">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

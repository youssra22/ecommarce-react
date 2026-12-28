import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRotateLeft,
  faHeadset,
  faShieldHalved,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";

const highlights = [
  { icon: faTruck, title: "Free Shipping", text: "On orders over 500 EGP" },
  { icon: faArrowRotateLeft, title: "Easy Returns", text: "14-day return policy" },
  { icon: faShieldHalved, title: "Secure Payment", text: "100% secure checkout" },
  { icon: faHeadset, title: "24/7 Support", text: "Contact us anytime" },
];

export default function ServiceHighlights() {
  return (
    <div className="border-y border-primary-100 bg-primary-50">
      <ul className="container mx-auto grid gap-6 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(({ icon, title, text }) => (
          <li key={title} className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-100">
              <FontAwesomeIcon icon={icon} className="text-lg text-primary-600" />
            </span>
            <div>
              <p className="text-sm font-semibold text-gray-900">{title}</p>
              <p className="text-xs text-gray-500">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

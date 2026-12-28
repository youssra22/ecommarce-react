import { Suspense } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGift, faPhone, faTruck } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { TopBarAccount } from "./Account";
import { CONTACT } from "./contact";

const linkClass =
  "flex items-center gap-1.5 transition-colors hover:text-primary-600";

export default function TopBar() {
  return (
    <div className="hidden border-b border-gray-100 text-sm lg:block">
      <div className="container mx-auto flex h-10 items-center justify-between px-4">
        <div className="flex items-center gap-6 text-gray-500">
          <span className="flex items-center gap-2">
            <FontAwesomeIcon icon={faTruck} className="text-xs text-primary-600" />
            Free Shipping on Orders 500 EGP
          </span>
          <span className="flex items-center gap-2">
            <FontAwesomeIcon icon={faGift} className="text-xs text-primary-600" />
            New Arrivals Daily
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 text-gray-500">
            <a href={CONTACT.phoneHref} className={linkClass}>
              <FontAwesomeIcon icon={faPhone} className="text-xs" />
              {CONTACT.phone}
            </a>
            <a href={CONTACT.emailHref} className={linkClass}>
              <FontAwesomeIcon icon={faEnvelope} className="text-xs" />
              {CONTACT.email}
            </a>
          </div>
          <span className="h-4 w-px bg-gray-200" />
          <div className="flex items-center gap-4 text-gray-600">
            <Suspense>
              <TopBarAccount />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}

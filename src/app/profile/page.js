import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBoxOpen,
  faGear,
  faHeart,
  faRightFromBracket,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import SignOutButton from "@/components/auth/SignOutButton";
import PageHeader from "@/components/ui/PageHeader";
import { requireUser } from "@/lib/session";

export const metadata = { title: "My Account" };

const links = [
  { href: "/profile/orders", label: "My Orders", icon: faBoxOpen },
  { href: "/wishlist", label: "My Wishlist", icon: faHeart },
  { href: "/profile/settings", label: "Settings", icon: faGear },
];

const cardClass =
  "flex w-full items-center gap-4 rounded-xl border border-gray-100 bg-white p-6 font-semibold shadow-sm transition-colors hover:border-primary-200 hover:text-primary-600";

export default async function ProfilePage() {
  const { name } = await requireUser("/profile");

  return (
    <div className="bg-gray-50/50">
      <PageHeader title="My Account" subtitle={`Welcome, ${name}`} icon={faUser} />
      <ul className="container mx-auto grid gap-4 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {links.map(({ href, label, icon }) => (
          <li key={href}>
            <Link href={href} className={cardClass}>
              <FontAwesomeIcon icon={icon} className="text-xl text-primary-600" />
              {label}
            </Link>
          </li>
        ))}
        <li>
          <SignOutButton className={cardClass}>
            <FontAwesomeIcon icon={faRightFromBracket} className="text-xl text-red-500" />
            Sign Out
          </SignOutButton>
        </li>
      </ul>
    </div>
  );
}

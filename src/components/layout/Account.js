import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import SignOutButton from "@/components/auth/SignOutButton";
import { getUser } from "@/lib/session";

const topBarClass = "flex items-center gap-1.5 transition-colors hover:text-primary-600";

export async function TopBarAccount() {
  const user = await getUser();

  if (user) {
    return (
      <>
        <Link href="/profile" className={topBarClass}>
          <FontAwesomeIcon icon={faUser} className="text-xs" />
          <span className="max-w-40 truncate">{user.name}</span>
        </Link>
        <SignOutButton className={topBarClass}>
          <FontAwesomeIcon icon={faRightFromBracket} className="text-xs" />
          Sign Out
        </SignOutButton>
      </>
    );
  }

  return (
    <>
      <Link href="/login" className={topBarClass}>
        <FontAwesomeIcon icon={faUser} className="text-xs" />
        Sign In
      </Link>
      <Link href="/signup" className={topBarClass}>
        <FontAwesomeIcon icon={faUserPlus} className="text-xs" />
        Sign Up
      </Link>
    </>
  );
}

export async function HeaderAccount() {
  const user = await getUser();

  return (
    <Link
      href={user ? "/profile" : "/login"}
      className="ml-2 hidden items-center gap-2 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm shadow-primary-600/20 transition-colors hover:bg-primary-700 lg:flex"
    >
      <FontAwesomeIcon icon={faUser} className="text-xs" />
      {user ? "Account" : "Sign In"}
    </Link>
  );
}

const buttonClass = "w-full rounded-xl border-2 px-4 py-3 transition-colors";
const filledClass = `${buttonClass} border-primary-600 bg-primary-600 text-white hover:bg-primary-700`;

export async function MobileAccount() {
  const user = await getUser();

  return (
    <div className="grid grid-cols-2 gap-3 p-4 pt-6 text-center font-semibold">
      {user ? (
        <>
          <p className="col-span-2 truncate text-left text-gray-700">Hi, {user.name}</p>
          <Link href="/profile" className={filledClass}>
            My Account
          </Link>
          <SignOutButton
            className={`${buttonClass} border-red-200 text-red-600 hover:bg-red-50`}
          >
            Sign Out
          </SignOutButton>
        </>
      ) : (
        <>
          <Link href="/login" className={filledClass}>
            Sign In
          </Link>
          <Link
            href="/signup"
            className={`${buttonClass} border-primary-600 text-primary-600 hover:bg-primary-50`}
          >
            Sign Up
          </Link>
        </>
      )}
    </div>
  );
}

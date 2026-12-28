"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Loading from "@/app/loading";

const buttonClass =
  "inline-block rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700";

export default function StoreStatus({ status, path }) {
  const router = useRouter();

  if (status === "loading") return <Loading />;

  const mustSignIn = status !== "failed";

  return (
    <div className="py-20 text-center">
      <p className="mb-6 text-gray-600">
        {mustSignIn
          ? "Your session has ended. Please sign in again."
          : "We could not load your items. Please try again."}
      </p>
      {mustSignIn ? (
        <Link
          href={`/login?expired=1&next=${path}`}
          prefetch={false}
          className={buttonClass}
        >
          Sign In
        </Link>
      ) : (
        <button type="button" onClick={() => router.refresh()} className={buttonClass}>
          Try Again
        </button>
      )}
    </div>
  );
}

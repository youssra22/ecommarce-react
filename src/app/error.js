"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="mb-3 text-3xl font-bold">Something went wrong</h1>
      <p className="mb-8 text-gray-500">
        We couldn&apos;t load this page. Please try again.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-full bg-primary-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
      >
        Try again
      </button>
    </div>
  );
}

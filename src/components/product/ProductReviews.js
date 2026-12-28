"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { formatDate } from "@/lib/date";

const PAGE_SIZE = 5;

export default function ProductReviews({ reviews }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  return (
    <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold">Reviews ({reviews.length})</h2>
      {reviews.length === 0 && (
        <p className="mt-4 text-gray-500">This product has no reviews yet.</p>
      )}
      <ul className="divide-y divide-gray-100">
        {reviews
          .slice(0, visibleCount)
          .map(({ _id, user, rating, review, createdAt }) => (
            <li key={_id} className="py-5">
              <p className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-medium">{user?.name ?? "Customer"}</span>
                <span className="flex items-center gap-1 text-sm">
                  <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
                  {rating}
                  <span className="sr-only">out of 5</span>
                </span>
                <span className="text-xs text-gray-500">{formatDate(createdAt)}</span>
              </p>
              <p dir="auto" className="wrap-anywhere text-gray-600">
                {review}
              </p>
            </li>
          ))}
      </ul>
      {visibleCount < reviews.length && (
        <button
          type="button"
          onClick={() => setVisibleCount(visibleCount + PAGE_SIZE)}
          className="mx-auto mt-2 block rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary-500 hover:text-primary-600"
        >
          Show more reviews
        </button>
      )}
    </section>
  );
}

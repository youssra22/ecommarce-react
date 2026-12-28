"use client";

import { useRouter } from "next/navigation";

export default function SortSelect({ value, options }) {
  const router = useRouter();

  function handleChange(event) {
    router.push(options.find((option) => option.value === event.target.value).href);
  }

  return (
    <label className="flex items-center gap-3 text-sm text-gray-600">
      Sort by:
      <select
        value={value}
        onChange={handleChange}
        className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

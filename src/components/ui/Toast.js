"use client";

import { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faCircleExclamation } from "@fortawesome/free-solid-svg-icons";

const DURATION = 3500;

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onClose, DURATION);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-6 z-50 flex justify-center"
    >
      {toast && (
        <p className="flex items-center gap-3 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
          <FontAwesomeIcon
            icon={toast.type === "error" ? faCircleExclamation : faCircleCheck}
            className={toast.type === "error" ? "text-red-400" : "text-primary-400"}
          />
          {toast.message}
        </p>
      )}
    </div>
  );
}

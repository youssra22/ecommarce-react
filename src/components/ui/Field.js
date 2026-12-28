import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Field({ label, name, icon, error, hint, children, ...props }) {
  const messageId = `${name}-message`;
  const message = error ?? hint;

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <FontAwesomeIcon
            icon={icon}
            className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
          />
        )}
        <input
          id={name}
          name={name}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={message ? messageId : undefined}
          className={`w-full rounded-xl border-2 border-gray-200 py-3 pr-12 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none aria-invalid:border-red-500 ${icon ? "pl-12" : "pl-4"}`}
          {...props}
        />
        {children}
      </div>
      {message && (
        <p
          id={messageId}
          className={`mt-2 text-sm ${error ? "text-red-600" : "text-gray-500"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}

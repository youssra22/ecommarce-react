import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";

const buttonClass =
  "flex h-10 w-10 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40";

export default function QuantityInput({ count, stock = Infinity, disabled, onChange }) {
  return (
    <div className="inline-flex items-center rounded-xl border border-gray-200 bg-white p-0.5">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={disabled || count <= 1}
        onClick={() => onChange(count - 1)}
        className={buttonClass}
      >
        <FontAwesomeIcon icon={faMinus} />
      </button>
      <span aria-live="polite" className="min-w-10 text-center font-medium">
        {count}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={disabled || count >= stock}
        onClick={() => onChange(count + 1)}
        className={buttonClass}
      >
        <FontAwesomeIcon icon={faPlus} />
      </button>
    </div>
  );
}

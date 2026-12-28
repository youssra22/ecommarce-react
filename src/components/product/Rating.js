import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";
import { faStar as faStarEmpty } from "@fortawesome/free-regular-svg-icons";

function getStarIcon(rating, position) {
  if (rating >= position) return faStar;
  if (rating >= position - 0.5) return faStarHalfStroke;
  return faStarEmpty;
}

export default function Rating({ average = 0, count = 0 }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2">
      <span
        role="img"
        aria-label={count ? `Rated ${average} out of 5` : "Not rated yet"}
        className="text-yellow-400"
      >
        {[1, 2, 3, 4, 5].map((position) => (
          <FontAwesomeIcon key={position} icon={getStarIcon(average, position)} />
        ))}
      </span>
      <span className="text-xs text-gray-500">
        {count ? `${average} (${count})` : "No reviews"}
      </span>
    </div>
  );
}

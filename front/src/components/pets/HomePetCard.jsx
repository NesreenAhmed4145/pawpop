import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MapPin, PawPrint } from "lucide-react";
import { assetUrl } from "../../utils/formatters";
import { calculateAge } from "../../services/petService";


function HomePetCard({ pet }) {
  const [liked, setLiked] = useState(false);

  const age = calculateAge(pet.BirthDate) || (pet.Age ? `${pet.Age} years` : "");
  const details = [pet.Breed, pet.Gender, pet.Weight ? `${Number(pet.Weight)} kg` : ""]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-64 bg-sand">
        {pet.ImageURL ? (
          <img
            src={assetUrl(pet.ImageURL)}
            alt={pet.Name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-text-muted">
            <PawPrint size={48} />
          </span>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-cocoa shadow-sm">
          {pet.Species}
        </span>

        <button
          type="button"
          onClick={() => setLiked(!liked)}
          aria-label={liked ? "Remove from favorites" : "Add to favorites"}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-cocoa shadow-sm transition hover:scale-105"
        >
          <Heart size={18} className={liked ? "fill-cocoa" : ""} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-semibold text-[#3a312b]">{pet.Name}</h3>
          {age && <span className="shrink-0 text-sm text-[#6b5e55]">{age}</span>}
        </div>

        {details && <p className="mt-3 text-sm text-[#8a7d74]">{details}</p>}

        {pet.Location && (
          <p className="mt-3 flex items-center gap-2 text-sm text-[#8a7d74]">
            <MapPin size={16} className="shrink-0" /> {pet.Location}
          </p>
        )}

        <p className="mt-3 line-clamp-2 min-h-[48px] flex-1 text-sm leading-6 text-[#6b5e55]">
          {pet.Description}
        </p>

        <div className="mt-5 flex gap-3">
          <Link
            to="/adoption"
            className="flex-1 rounded-full border border-sand bg-white py-3 text-center text-sm font-medium text-[#3a312b] shadow-sm transition hover:bg-sand-soft"
          >
            View details
          </Link>
          <Link
            to="/adoption"
            className="flex-1 rounded-full bg-cocoa py-3 text-center text-sm font-medium text-white transition hover:bg-cocoa-hover"
          >
            Adopt
          </Link>
        </div>
      </div>
    </article>
  );
}

export default HomePetCard;
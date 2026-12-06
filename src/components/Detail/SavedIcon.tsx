import { Detail } from "@/lib/types";
import { toggleSavedMovie, useSavedMovies } from "@/lib/saved";
import { FaHeart, FaRegHeart } from "react-icons/fa6";

function SavedIcon({ movie }: { movie: Detail }) {
  const saved = useSavedMovies();
  const isSaved = saved?.some((m) => m.id === movie.id) ?? false;

  return (
    <button
      aria-label="heart icon"
      className="transition-colors duration-150 hover:text-accent"
      onClick={() => toggleSavedMovie(movie)}
    >
      {isSaved ? (
        <FaHeart className="inline text-accent" />
      ) : (
        <FaRegHeart className="inline" />
      )}
    </button>
  );
}

export default SavedIcon;

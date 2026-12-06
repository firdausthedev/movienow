"use client";

import MovieCard from "@/components/MovieList/Card";
import {
  EmptyListMessage,
  ListContainer,
  ListHeading,
} from "@/components/MovieList/List";
import { MovieListSkeleton } from "@/components/Skeleton/Skeleton";
import { useSavedMovies } from "@/lib/saved";

export default function Saved() {
  // Updates by itself when a movie is saved/un-saved in the detail modal.
  const movies = useSavedMovies();

  if (!movies) {
    return (
      <div>
        <MovieListSkeleton amount={20} />
      </div>
    );
  }

  return (
    <main id="movies" className="container py-10">
      <ListHeading value="Saved movies" />
      {movies.length > 0 ? (
        <ListContainer>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </ListContainer>
      ) : (
        <EmptyListMessage />
      )}
    </main>
  );
}

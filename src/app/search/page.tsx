import MovieCard from "@/components/MovieList/Card";
import MovieList, {
  EmptyListMessage,
  ListContainer,
  ListHeading,
} from "@/components/MovieList/List";
import { getMoviesByPersonId, getSearch } from "@/lib/actions";
import { Movie, Role } from "@/lib/types";

function MoviesByActor({ movies, name }: { movies: Movie[]; name: string }) {
  return (
    <main id="movies" className="container py-10">
      <ListHeading value={`Movies for: ${name}`} />
      {movies.length > 0 ? (
        <ListContainer>
          {movies.map((movie) => {
            return <MovieCard key={movie.id} movie={movie} />;
          })}
        </ListContainer>
      ) : (
        <EmptyListMessage />
      )}
    </main>
  );
}

export default async function Search({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const search = params["query"] ?? "";
  const pageNumber = params["page"] ?? "1";
  const person = params["person"] ?? "";
  const name = params["name"] ?? "";
  const roleOption = params["role"] ?? "";

  let movies;

  if (person) {
    movies = await getMoviesByPersonId(person, pageNumber);
    if (roleOption === Role.Director) {
      const directedMovies = movies.crew.filter((movie) => {
        return movie.job === Role.Director;
      });
      return <MoviesByActor movies={directedMovies} name={name} />;
    }
    return <MoviesByActor movies={movies.cast.slice(0, 40)} name={name} />;
  } else {
    movies = await getSearch(search, pageNumber);
    return (
      <main>
        <MovieList
          page={pageNumber}
          movies={movies}
          heading={`Movies for: ${search}`}
        />
      </main>
    );
  }
}

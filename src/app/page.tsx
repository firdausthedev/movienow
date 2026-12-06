import Carousell from "@/components/Carousell/Carousell";
import MovieList from "@/components/MovieList/List";
import { getMovies, getMoviesCarousel } from "@/lib/actions";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const pageNumber = params["page"] ?? "1";
  const genre = params["genre"] ?? "";
  const select = params["select"] ?? "";
  const moviesCarousel = await getMoviesCarousel(genre);
  const movieList = await getMovies(genre, select, pageNumber);
  return (
    <main>
      <Carousell movies={moviesCarousel} />
      <MovieList
        movies={movieList}
        heading="Recent releases"
        page={pageNumber}
      />
    </main>
  );
}

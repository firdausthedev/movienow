import {
  Detail,
  GenreResponse,
  MovieCredits,
  MoviesResponse,
  SortSelection,
} from "./types";

const API = `&api_key=${process.env.TMDB_API_KEY}`;
const DEFAULT_SORT = "&sort_by=popularity.desc";
// Cache TMDB responses on the server so repeat visits don't re-fetch
const HOUR = { next: { revalidate: 3600 } };
const DAY = { next: { revalidate: 86400 } };

const FILTER = "&include_adult=false&include_video=false&language=en-US&";

export const getGenres = async () => {
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/genre/movie/list?${API}`,
      DAY,
    );
    const data = await res.json();
    return { genres: data.genres ?? [] } as GenreResponse;
  } catch {
    return { genres: [] } as GenreResponse;
  }
};

export const getMovies = async (
  genre: string,
  option: string,
  page: string,
) => {
  const genres = genre ? `&with_genres=${genre}` : "";
  let sort;
  if (option) {
    if (option === SortSelection.Popularity) {
      sort = DEFAULT_SORT;
    }
    if (option === SortSelection.Rating) {
      sort = "&sort_by=vote_average.desc&vote_count.gte=10";
    }
    if (option === SortSelection.Recent) {
      sort = "&sort_by=release_date.desc";
    }
  } else {
    sort = DEFAULT_SORT;
  }

  const res = await fetch(
    `https://api.themoviedb.org/3/discover/movie?page=${page + FILTER + sort + genres + API}`,
    HOUR,
  );
  const data = await res.json();
  return data as MoviesResponse;
};

export const getMoviesCarousel = async (genre: string) => {
  const genres = genre ? `&with_genres=${genre}` : "";
  const res = await fetch(
    `https://api.themoviedb.org/3/discover/movie?page=1${FILTER + DEFAULT_SORT + genres + API}`,
    HOUR,
  );
  const data: MoviesResponse = await res.json();
  return data.results.slice(0, 4);
};

export const getSearch = async (query: string, page: string) => {
  const pageQuery = `&page=${page}`;

  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?query=${query + pageQuery + FILTER + API}`,
    HOUR,
  );
  const data = await res.json();
  return data as MoviesResponse;
};

export const getDetail = async (id: string) => {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?${API}&append_to_response=credits,videos,recommendations`,
    DAY,
  );
  const data = await res.json();
  return data as Detail;
};

export const getMoviesByPersonId = async (id: string, page: string = "1") => {
  const pageQuery = `&page=${page}`;
  const res = await fetch(
    `https://api.themoviedb.org/3/person/${id}/movie_credits?${API + pageQuery + FILTER}`,
    DAY,
  );
  const data = await res.json();
  return data as MovieCredits;
};

import { getDetail } from "@/lib/actions";
import { Detail } from "@/lib/types";

// Let Vercel's CDN keep each movie's response for a day, so repeat opens
// of the same movie never reach the function (no Fast Origin Transfer).
const CACHE_HEADERS = {
  "Cache-Control": "public, max-age=3600",
  "CDN-Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  // TMDB ids are numeric; reject anything else so the route can't be
  // used as an open proxy.
  if (!id || !/^\d{1,9}$/.test(id)) {
    return Response.json({ error: "Invalid ID" }, { status: 400 });
  }

  try {
    const movie: Detail = await getDetail(id);
    if (!movie || !movie.id) {
      return Response.json({ status_code: 34 }, { status: 404 });
    }
    return Response.json(slim(movie), { status: 200, headers: CACHE_HEADERS });
  } catch {
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// TMDB returns the full cast, full crew, every video and 20 recommendations
// (often 100 KB+ per movie). The modal only shows a few of each, so send
// only those.
function slim(movie: Detail): Detail {
  const trailer = movie.videos?.results?.find(
    (v) => v.site === "YouTube" && v.type === "Trailer",
  );
  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
    vote_count: movie.vote_count,
    genres: movie.genres ?? [],
    credits: {
      cast: (movie.credits?.cast ?? [])
        .slice(0, 5)
        .map(({ id, name, cast_id }) => ({ id, name, cast_id })),
      crew: (movie.credits?.crew ?? [])
        .filter((p) => p.job === "Director")
        .map(({ id, name, job }) => ({ id, name, job })),
    },
    videos: {
      id: movie.videos?.id,
      results: trailer
        ? [{ key: trailer.key, site: trailer.site, type: trailer.type }]
        : [],
    },
    recommendations: {
      ...movie.recommendations,
      results: (movie.recommendations?.results ?? []).slice(0, 5),
    },
  };
}

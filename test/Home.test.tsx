import Home from "@/app/page";
import { render, screen } from "@testing-library/react";
import { Movie, MoviesResponse } from "@/lib/types";

jest.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ replace: jest.fn(), push: jest.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

// Swiper ships ESM only; the carousel isn't what this test is about.
jest.mock("@/components/Carousell/Carousell", () => ({
  __esModule: true,
  default: () => <div data-testid="carousel" />,
}));

const movie: Movie = {
  adult: false,
  backdrop_path: null,
  genre_ids: [],
  id: 1,
  original_language: "en",
  original_title: "Test Movie",
  overview: "A movie used in tests.",
  popularity: 1,
  poster_path: null,
  release_date: "2024-01-01",
  title: "Test Movie",
  video: false,
  vote_average: 8,
  vote_count: 10,
};

const response: MoviesResponse = {
  page: 1,
  results: [movie],
  total_pages: 1,
  total_results: 1,
};

beforeEach(() => {
  global.fetch = jest.fn().mockResolvedValue({
    json: () => Promise.resolve(response),
  }) as jest.Mock;
});

it("renders the home page with movies from TMDB", async () => {
  const ui = await Home({ searchParams: Promise.resolve({}) });
  render(ui);
  expect(screen.getByTestId("carousel")).toBeInTheDocument();
  expect(screen.getByText("Recent releases")).toBeInTheDocument();
  expect(screen.getByText("Test Movie")).toBeInTheDocument();
});

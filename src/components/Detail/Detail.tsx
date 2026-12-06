"use client";

import { useEffect, useState } from "react";
import { FaXmark } from "react-icons/fa6";
import { useSearchParams } from "next/navigation";
import { setQueryParam } from "@/lib/url";
import { Detail } from "@/lib/types";
import DetailSkeleton from "../Skeleton/Skeleton";
import { Content } from "./Content";

type Result = { id: string; movie: Detail | null; error: string };

export default function DetailModal() {
  // The last fetched movie, tagged with its id. While it doesn't match the
  // id in the URL we're still loading, so no state reset is needed.
  const [result, setResult] = useState<Result | null>(null);
  const searchParams = useSearchParams();
  const detail = searchParams?.get("detail");

  useEffect(() => {
    if (!detail) return;
    let ignore = false;
    async function fetchMovie(id: string) {
      let next: Result;
      try {
        const res = await fetch(`/api/detail/${id}`);
        const movie = await res.json();
        next =
          res.ok && movie.status_code !== 34
            ? { id, movie, error: "" }
            : { id, movie: null, error: "Failed to fetch movie." };
      } catch {
        next = { id, movie: null, error: "Something went wrong" };
      }
      if (!ignore) setResult(next);
    }
    fetchMovie(detail);
    return () => {
      ignore = true;
    };
  }, [detail]);

  if (!detail) {
    return null;
  }
  if (!result || result.id !== detail) {
    return <DetailSkeleton />;
  }
  const { movie, error } = result;
  return (
    <div
      aria-label="modal"
      className="fixed inset-0 z-40 flex size-full items-center justify-center bg-slate-800/15 px-5 shadow-md backdrop-blur-xs md:px-0"
    >
      <div
        aria-label="modal-content"
        className="flex h-3/4 w-lg flex-col gap-3 rounded-xl bg-black p-5"
      >
        <div className="flex justify-end">
          <button
            onClick={() => {
              setQueryParam("detail", null, "replace");
            }}
            aria-label="close-modal"
            className="flex w-fit rounded-full p-3 transition-colors duration-200 ease-in-out hover:bg-white/70"
          >
            <FaXmark aria-hidden="true" className="text-base text-white" />
          </button>
        </div>

        {error && <p className="text-white">{error}</p>}
        {movie && <Content movie={movie} />}
      </div>
    </div>
  );
}

"use client";

import { MoviesResponse } from "@/lib/types";
import styles from "./content.module.css";
import { setQueryParam } from "@/lib/url";
export default function Recommendation({
  recommendations,
  max,
}: {
  max: number;
  recommendations: MoviesResponse;
}) {
  if (recommendations.results.length <= 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <h3 className={styles.header}>Recommended Movies</h3>
      <div className={styles.customLinkContainer}>
        {recommendations.results.slice(0, max).map((movie, index) => {
          const shortedTitle =
            movie.title.length > 50
              ? movie.title.slice(0, 50) + "..."
              : movie.title;
          return (
            <button
              type="button"
              onClick={() => setQueryParam("detail", movie.id.toString())}
              key={index}
              className={styles.customLink}
            >
              {shortedTitle}
            </button>
          );
        })}
      </div>
    </div>
  );
}

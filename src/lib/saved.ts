"use client";

import { useMemo, useSyncExternalStore } from "react";
import { Detail, Movie } from "./types";

const KEY = "savedMovies";
const CHANGE_EVENT = "saved-movies-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange); // other tabs
  window.addEventListener(CHANGE_EVENT, onChange); // this tab
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function readRaw() {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function parse(raw: string): Movie[] {
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Movie[];
  } catch (error) {
    console.error("Error parsing saved movies:", error);
    return [];
  }
}

/** Saved movies from localStorage; null during server render. */
export function useSavedMovies(): Movie[] | null {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  return useMemo(() => (raw === null ? null : parse(raw)), [raw]);
}

export function toggleSavedMovie(movie: Detail | Movie) {
  try {
    const movies = parse(readRaw());
    const updated = movies.some((m) => m.id === movie.id)
      ? movies.filter((m) => m.id !== movie.id)
      : [...movies, movie as Movie];
    localStorage.setItem(KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch (error) {
    console.error("Error saving movie:", error);
  }
}

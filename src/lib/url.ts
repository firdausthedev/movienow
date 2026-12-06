"use client";

/**
 * Change one query param in the address bar WITHOUT asking the server to
 * re-render the page. Next.js (14.1+) keeps useSearchParams() in sync with
 * window.history, so client components still react to the change.
 *
 * Use this for UI-only state (the detail modal). Using router.push / <Link>
 * for these re-renders the whole server page on every click, which is what
 * was burning Fast Origin Transfer on Vercel.
 */
export function setQueryParam(
  name: string,
  value: string | null,
  mode: "push" | "replace" = "push",
) {
  const params = new URLSearchParams(window.location.search);
  if (value === null) {
    params.delete(name);
  } else {
    params.set(name, value);
  }
  const query = params.toString();
  const url = window.location.pathname + (query ? `?${query}` : "");
  if (mode === "push") {
    window.history.pushState(null, "", url);
  } else {
    window.history.replaceState(null, "", url);
  }
}

"use client";

import { FaAngleDown } from "react-icons/fa6";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { SortSelection } from "@/lib/types";

export function Sort() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [sort, setSort] = useState(false);
  const select = searchParams?.get("select") ?? SortSelection.Popularity;

  function handleSortClick() {
    setSort((open) => !open);
  }
  if (pathname !== "/") {
    return null;
  }
  return (
    <div className="relative">
      <button
        onClick={handleSortClick}
        id="sort-menu"
        aria-haspopup="true"
        data-dropdown-toggle="dropdown"
        className="flex w-36 items-center justify-between rounded-md bg-slate-800 p-2 text-sm hover:text-gray"
        type="button"
      >
        {select}
        <FaAngleDown aria-hidden="true" />
      </button>
      <div
        id="dropdown"
        className={`absolute z-10 mt-3 w-36 divide-y rounded-lg bg-slate-800 shadow-sm ${sort ? "block" : "hidden"}`}
      >
        <ul
          className="py-2 text-sm"
          aria-labelledby="sort-menu"
          role="menu"
          aria-orientation="vertical"
        >
          <Selection
            id="sort-menu-item-0"
            value={SortSelection.Popularity}
            onDone={() => setSort(false)}
          />
          <Selection
            id="sort-menu-item-1"
            value={SortSelection.Recent}
            onDone={() => setSort(false)}
          />
          <Selection
            id="sort-menu-item-2"
            value={SortSelection.Rating}
            onDone={() => setSort(false)}
          />
        </ul>
      </div>
    </div>
  );
}

function Selection({
  value,
  id,
  onDone,
}: {
  value: string;
  id: string;
  onDone: () => void;
}) {
  const { replace } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleSelectClick() {
    const params = new URLSearchParams(searchParams!);
    params.set("select", value);
    onDone();

    replace(`${pathname}?${params.toString()}`, { scroll: false });
  }
  return (
    <li
      className={`flex w-full items-center justify-between px-4 py-2 hover:bg-slate-900`}
    >
      <button
        onClick={handleSelectClick}
        type="button"
        className="flex flex-1"
        role="menuitem"
        id={id}
      >
        {value}
      </button>
    </li>
  );
}

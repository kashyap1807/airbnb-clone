"use client";

import { useState } from "react";
import { listing } from "@/data/listing";
import { HeartIcon, ShareIcon } from "../icons";

export default function TitleBar() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex items-end justify-between gap-6 pb-4 pt-6">
      <h1 className="text-[26px] font-semibold leading-tight">
        {listing.title}
      </h1>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium underline underline-offset-2 transition-colors hover:bg-surface-alt"
        >
          <ShareIcon className="h-4 w-4" />
          Share
        </button>
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-pressed={saved}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium underline underline-offset-2 transition-colors hover:bg-surface-alt"
        >
          <HeartIcon
            className={`h-4 w-4 transition-colors duration-200 ${
              saved ? "fill-rausch text-rausch" : "fill-transparent"
            }`}
          />
          {saved ? "Saved" : "Save"}
        </button>
      </div>
    </div>
  );
}

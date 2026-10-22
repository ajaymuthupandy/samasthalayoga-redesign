"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Click-to-load YouTube embed: no third-party JS until the visitor asks for it.
 * The poster is the 16:9 maxres thumbnail (hqdefault is 4:3 with black bars baked in), falling back
 * to hqdefault for videos that have no maxres frame. `className` can override the frame's size, and
 * `zoom` crops a video whose own picture is letterboxed (black bars inside the frame).
 */
export default function YouTube({
  id,
  title,
  start,
  zoom = 1,
  className = "aspect-video",
}: {
  id: string;
  title: string;
  start?: number;
  zoom?: number;
  className?: string;
}) {
  const [play, setPlay] = useState(false);
  const [poster, setPoster] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  const params = new URLSearchParams({ autoplay: "1", rel: "0", ...(start ? { start: String(start) } : {}) });

  return (
    <div className={`relative w-full overflow-hidden bg-pale ${className}`}>
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full bg-black"
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play video: ${title}`}>
          <span className="absolute inset-0" style={zoom !== 1 ? { transform: `scale(${zoom})` } : undefined}>
            <Image
              src={poster}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              onError={() => setPoster(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)}
            />
          </span>
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center bg-white text-brand transition-transform duration-300 group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

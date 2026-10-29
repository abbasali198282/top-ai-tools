'use client';

import { useState } from 'react';
import Image from 'next/image';

type Props = {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
};

export default function AlternativesVideo({ id, title, channel, thumbnail }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="rounded-2xl border border-slate-800 bg-[#0c1017] overflow-hidden">
      <div className="relative aspect-video bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 h-full w-full cursor-pointer"
          >
            <Image
              src={thumbnail}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition group-hover:opacity-90"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition group-hover:scale-105">
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="p-4">
        <p className="text-sm font-semibold text-white leading-snug">{title}</p>
        <p className="text-xs text-slate-500 mt-1">{channel} · YouTube</p>
      </figcaption>
    </figure>
  );
}

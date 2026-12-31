"use client";

import React, { useState } from "react";
import { Play, Clock, FileText } from "lucide-react";
import { PRIMARY_PROJECT_VIDEO, SiteVideo } from "@/data/videos";
import { getImageMeta } from "@/data/images";

interface VideoFacadeProps {
  video?: SiteVideo;
}

/**
 * Zero-LCP-Penalty Video Facade.
 * Never loads third-party YouTube iframe scripts until the user explicitly clicks Play.
 * Includes key moments and collapsible AEO/GEO full transcript directly in the DOM.
 */
export function VideoFacade({ video = PRIMARY_PROJECT_VIDEO }: VideoFacadeProps) {
  const [loaded, setLoaded] = useState(false);
  const thumbMeta = getImageMeta("kitchen-remodel");

  return (
    <div className="space-y-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-brand-navy-deep shadow-lg">
        {loaded ? (
          <iframe
            src={video.embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            aria-label={`Play video: ${video.title}`}
            className="group relative block h-full w-full cursor-pointer text-left"
          >
            <img
              src={thumbMeta.webpDefault}
              alt={video.thumbnailAlt}
              width={thumbMeta.width}
              height={thumbMeta.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover brightness-75 transition duration-300 group-hover:scale-[1.02] group-hover:brightness-90"
            />
            <span className="absolute inset-0 flex flex-col items-center justify-center p-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-red text-white shadow-xl ring-4 ring-white/30 transition group-hover:scale-110 group-hover:bg-brand-red-dark">
                <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
              </span>
              <span className="mt-3 rounded-full bg-brand-navy-deep/85 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
                Watch Project Walkthrough ({video.durationDisplay})
              </span>
            </span>
          </button>
        )}
      </div>

      {/* Video Key Moments */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1 font-bold text-brand-navy">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Key Moments:
        </span>
        {video.keyMoments.map((clip) => (
          <span key={clip.name} className="rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
            0:{String(clip.startOffset).padStart(2, "0")} {clip.name}
          </span>
        ))}
      </div>

      {/* AEO/GEO Full Indexed Transcript */}
      <details className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center gap-2 font-bold text-brand-navy">
          <FileText className="h-4 w-4 text-brand-red" aria-hidden="true" />
          <span>Read Full Video Transcript</span>
        </summary>
        <p className="mt-3 leading-relaxed text-slate-600">{video.transcript}</p>
        <p className="mt-2 text-xs text-slate-500">
          Captions file available:{" "}
          <a href={video.captionTrackPath} className="font-semibold text-brand-red underline">
            WebVTT Transcript (.vtt)
          </a>
        </p>
      </details>
    </div>
  );
}

"use client";

import type { Lesson } from "@/lib/types";

/** Turns YouTube watch/short links into embeddable URLs. */
function youtubeEmbed(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : u.pathname.startsWith("/embed/") ? url : null;
    }
    if (u.hostname === "youtu.be") return `https://www.youtube-nocookie.com/embed${u.pathname}`;
  } catch {
    return null;
  }
  return null;
}

/** Shows a lesson: a video player for VIDEO lessons, formatted text for TEXT lessons. */
export function LessonContent({ lesson }: { lesson: Lesson }) {
  if (!lesson.content) {
    return <p className="text-secondary">Enroll in the course to see this lesson.</p>;
  }
  if (lesson.type === "VIDEO") {
    const embed = youtubeEmbed(lesson.content);
    if (embed) {
      return (
        <div className="ratio ratio-16x9">
          <iframe
            key={lesson.id}
            src={embed}
            title={lesson.title}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="rounded"
          />
        </div>
      );
    }
    return (
      <div>
        <video key={lesson.id} src={lesson.content} controls className="w-100 rounded bg-dark" style={{ maxHeight: 420 }} />
        <p className="small mt-2">
          <a href={lesson.content} target="_blank" rel="noreferrer">
            Open video in a new tab
          </a>
        </p>
      </div>
    );
  }
  return (
    <article className="lesson-text">
      {lesson.content.split(/\n{2,}/).map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </article>
  );
}

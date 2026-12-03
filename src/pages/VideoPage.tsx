import { site } from '../lib/site';

function embedUrl(raw: string): string | null {
  const url = raw.trim();
  if (!url) return null;
  const ytWatch = url.match(/[?&]v=([\w-]{6,})/);
  if (ytWatch) return `https://www.youtube.com/embed/${ytWatch[1]}`;
  const ytShort = url.match(/youtu\.be\/([\w-]{6,})/);
  if (ytShort) return `https://www.youtube.com/embed/${ytShort[1]}`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return url;
}

export function VideoPage() {
  const embed = embedUrl(site.writerVideoUrl);

  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-amber-700">
        3–5 minutes
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-stone-900 sm:text-5xl">
        The Writer's Video
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
        A short reflection on my semester as both a writer and a reader — how my
        process changed, what I struggled with, and what I am carrying forward.
      </p>

      <div className="mt-10 overflow-hidden rounded-2xl border border-stone-200 bg-stone-900 shadow-sm">
        {embed ? (
          <div className="aspect-video w-full">
            <iframe
              src={embed}
              title="Writer's Video"
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 px-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
              <span className="text-2xl">▶</span>
            </div>
            <p className="font-serif text-lg text-white">
              The video will appear here
            </p>
            <p className="max-w-md text-sm leading-relaxed text-stone-300">
              Record your 3–5 minute reflection, upload it to YouTube or Vimeo as an
              unlisted or public video, then paste the link into the site settings to
              publish it on this page.
            </p>
          </div>
        )}
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="font-serif text-xl font-semibold text-stone-900">
            In this video
          </h2>
          <ul className="mt-4 space-y-3">
            {site.videoNotes.map((note) => (
              <li key={note} className="flex gap-3 text-stone-600">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                <span className="leading-relaxed">{note}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="font-serif text-xl font-semibold text-stone-900">
            For viewers
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            This video, along with the three portfolio entries, is part of my final
            portfolio. If the video does not play here, it can also be opened directly
            on YouTube or Vimeo using the link shared in class.
          </p>
        </div>
      </div>
    </div>
  );
}

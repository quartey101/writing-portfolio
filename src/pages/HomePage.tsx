import { EntryCard } from '../components/EntryCard';
import { useEntries } from '../hooks/useEntries';
import { site } from '../lib/site';

export function HomePage() {
  const { entries, loading, error } = useEntries();

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={site.heroImage}
            alt="A person reads and writes by candlelight"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/50 to-[#faf7f2]" />
        </div>
        <div className="relative mx-auto max-w-5xl px-5 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-40">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-amber-200">
            Final Writing Portfolio
          </p>
          <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight text-white sm:text-6xl">
            {site.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-100">
            {site.tagline} Three pieces, one revision narrative, and a short video
            reflection on a semester of writing and reading.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-stone-900">
              Portfolio Entries
            </h2>
            <p className="mt-2 max-w-xl text-stone-600">
              Each entry can be revised before the final portfolio. These are the
              versions I am presenting together.
            </p>
          </div>
        </div>

        {loading && (
          <div className="grid gap-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-48 animate-pulse rounded-2xl border border-stone-200 bg-white"
              />
            ))}
          </div>
        )}

        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700">
            Could not load the entries. Please try again later.
          </p>
        )}

        {!loading && !error && (
          <div className="grid gap-6">
            {entries.map((entry) => (
              <EntryCard key={entry.id} entry={entry} />
            ))}
            {entries.length === 0 && (
              <p className="text-stone-500">No entries published yet.</p>
            )}
          </div>
        )}
      </section>

      <section className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
          <h2 className="font-serif text-2xl font-semibold text-stone-900">
            The Writer's Video
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-stone-600">
            A 3–5 minute reflection on my semester as both a writer and a reader —
            what changed, what was hard, and what I am taking with me.
          </p>
          <a
            href="#/video"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-700"
          >
            Watch the video
          </a>
        </div>
      </section>
    </div>
  );
}

import { EntryCard } from '../components/EntryCard';
import { useEntries } from '../hooks/useEntries';

export function EntriesPage() {
  const { entries, loading, error } = useEntries();

  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
      <h1 className="font-serif text-4xl font-semibold text-stone-900">
        Portfolio Entries
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-stone-600">
        All three pieces of the final portfolio, presented together. Entries #1 and #2
        have been revised in response to workshop feedback; Entry #3 is the final new
        piece — a revision narrative.
      </p>

      <div className="mt-10 grid gap-6">
        {loading &&
          [0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-48 animate-pulse rounded-2xl border border-stone-200 bg-white"
            />
          ))}
        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700">
            Could not load the entries. Please try again later.
          </p>
        )}
        {!loading && !error && entries.map((entry) => (
          <EntryCard key={entry.id} entry={entry} />
        ))}
        {!loading && !error && entries.length === 0 && (
          <p className="text-stone-500">No entries published yet.</p>
        )}
      </div>
    </div>
  );
}

import { Link } from './Link';
import type { PortfolioEntry } from '../lib/types';
import { formatDate } from '../lib/format';

export function EntryCard({ entry }: { entry: PortfolioEntry }) {
  return (
    <Link
      to={`/entry/${entry.slug}`}
      className="group flex flex-col gap-5 overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-lg sm:flex-row"
    >
      {entry.cover_image_url && (
        <div className="h-48 w-full shrink-0 overflow-hidden sm:h-auto sm:w-64">
          <img
            src={entry.cover_image_url}
            alt={entry.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-amber-100 px-2.5 py-1 font-medium uppercase tracking-wide text-amber-800">
            Portfolio Entry #{entry.entry_number}
          </span>
          {entry.genre && (
            <span className="text-stone-500">{entry.genre}</span>
          )}
        </div>
        <h3 className="font-serif text-2xl font-semibold text-stone-900 group-hover:text-amber-800">
          {entry.title}
        </h3>
        {entry.subtitle && (
          <p className="mt-1 text-sm text-stone-500">{entry.subtitle}</p>
        )}
        {entry.summary && (
          <p className="mt-3 flex-1 leading-relaxed text-stone-600">
            {entry.summary}
          </p>
        )}
        <p className="mt-4 text-sm text-stone-400">
          {entry.read_minutes} min read · Updated {formatDate(entry.updated_at)}
        </p>
      </div>
    </Link>
  );
}

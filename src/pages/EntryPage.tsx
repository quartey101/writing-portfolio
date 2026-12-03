import { useEffect, useState } from 'react';
import { Link } from '../components/Link';
import { supabase } from '../lib/supabase';
import type { PortfolioEntry } from '../lib/types';
import { formatDate, renderInline } from '../lib/format';

function Paragraph({ text }: { text: string }) {
  const parts = renderInline(text);
  return (
    <p className="mb-6 text-lg leading-[1.8] text-stone-700">
      {parts.map((part, i) =>
        typeof part === 'string' ? (
          <span key={i}>{part}</span>
        ) : (
          <strong key={i} className="font-semibold text-stone-900">
            {part.bold}
          </strong>
        )
      )}
    </p>
  );
}

export function EntryPage({ slug }: { slug: string }) {
  const [entry, setEntry] = useState<PortfolioEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setNotFound(false);
    supabase
      .from('entries')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!alive) return;
        if (error) {
          setLoading(false);
          return;
        }
        if (!data) {
          setNotFound(true);
          setLoading(false);
          return;
        }
        setEntry(data as PortfolioEntry);
        setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <div className="h-8 w-40 animate-pulse rounded bg-stone-200" />
        <div className="mt-6 h-14 w-full animate-pulse rounded bg-stone-200" />
        <div className="mt-10 space-y-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="h-5 w-full animate-pulse rounded bg-stone-100" />
          ))}
        </div>
      </div>
    );
  }

  if (notFound || !entry) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <h1 className="font-serif text-3xl font-semibold text-stone-900">
          This entry could not be found
        </h1>
        <p className="mt-3 text-stone-600">
          The link may be out of date. All current entries are listed on the entries
          page.
        </p>
        <Link
          to="/entries"
          className="mt-6 inline-block rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-stone-700"
        >
          Browse entries
        </Link>
      </div>
    );
  }

  const paragraphs = entry.body.split(/\n\s*\n/).filter(Boolean);

  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        to="/entries"
        className="text-sm text-stone-500 transition-colors hover:text-stone-800"
      >
        ← All entries
      </Link>

      {entry.cover_image_url && (
        <img
          src={entry.cover_image_url}
          alt={entry.title}
          className="mt-6 aspect-[16/8] w-full rounded-2xl object-cover"
        />
      )}

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-amber-100 px-2.5 py-1 font-medium uppercase tracking-wide text-amber-800">
            Portfolio Entry #{entry.entry_number}
          </span>
          {entry.genre && <span className="text-stone-500">{entry.genre}</span>}
          <span className="text-stone-400">· {entry.read_minutes} min read</span>
        </div>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-stone-900 sm:text-5xl">
          {entry.title}
        </h1>
        {entry.subtitle && (
          <p className="mt-3 font-serif text-lg italic text-stone-500">
            {entry.subtitle}
          </p>
        )}
        <p className="mt-4 text-sm text-stone-400">
          Updated {formatDate(entry.updated_at)}
        </p>
      </header>

      <div className="mt-10">
        {paragraphs.map((p, i) => (
          <Paragraph key={i} text={p} />
        ))}
      </div>

      <footer className="mt-12 border-t border-stone-200 pt-8">
        <Link
          to="/entries"
          className="text-sm font-medium text-amber-800 hover:text-amber-900"
        >
          ← Back to all entries
        </Link>
      </footer>
    </article>
  );
}

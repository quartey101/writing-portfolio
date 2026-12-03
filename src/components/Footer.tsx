import { Link } from './Link';
import { site } from '../lib/site';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          <span className="font-serif font-semibold text-stone-700">{site.title}</span>
          {' '}— a final writing portfolio by {site.author}.
        </p>
        <div className="flex items-center gap-4">
          <Link to="/entries" className="hover:text-stone-800">Entries</Link>
          <Link to="/video" className="hover:text-stone-800">Video</Link>
        </div>
      </div>
    </footer>
  );
}

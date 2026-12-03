import { Link } from './Link';
import { site } from '../lib/site';

export function Header({ route }: { route: string }) {
  const nav = [
    { label: 'Home', path: '/' },
    { label: 'Entries', path: '/entries' },
    { label: "Writer's Video", path: '/video' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-[#faf7f2]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-serif text-xl font-semibold tracking-tight text-stone-900">
            {site.title}
          </span>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-amber-700 sm:inline">
            Portfolio
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {nav.map((item) => {
            const active =
              item.path === '/' ? route === '/' : route.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors sm:px-4 ${
                  active
                    ? 'bg-stone-900 text-[#faf7f2]'
                    : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

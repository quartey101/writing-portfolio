import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { EntriesPage } from './pages/EntriesPage';
import { EntryPage } from './pages/EntryPage';
import { VideoPage } from './pages/VideoPage';

function getRoute(): string {
  const hash = window.location.hash.replace(/^#/, '');
  return hash === '' ? '/' : hash;
}

export default function App() {
  const [route, setRoute] = useState<string>(getRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  let page: React.ReactNode;
  if (route === '/' || route === '') {
    page = <HomePage />;
  } else if (route === '/entries') {
    page = <EntriesPage />;
  } else if (route.startsWith('/entry/')) {
    page = <EntryPage slug={route.slice('/entry/'.length)} />;
  } else if (route === '/video') {
    page = <VideoPage />;
  } else {
    page = <HomePage />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#faf7f2] font-sans text-stone-800 antialiased">
      <Header route={route} />
      <main className="flex-1">{page}</main>
      <Footer />
    </div>
  );
}

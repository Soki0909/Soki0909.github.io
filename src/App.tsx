import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Suspense, lazy, useEffect } from 'react';
import { initGA, useGoogleAnalytics } from './utils/analytics';
import ScrollManager from './components/ScrollManager';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import MigrationNotice from './components/MigrationNotice';

const Hub = lazy(() => import('./pages/Hub'));
const Profile = lazy(() => import('./pages/Profile'));
const Document = lazy(() => import('./pages/Document'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** 以前のURLから、対応する新しいページへ移す */
const LEGACY_REDIRECTS: { from: string; to: string }[] = [
  { from: '/about', to: '/profile' },
  { from: '/skills', to: '/profile#skills' },
  { from: '/experience', to: '/#works' },
  { from: '/vision', to: '/profile' },
  { from: '/works', to: '/#works' },
  { from: '/works/:id', to: '/#works' },
  { from: '/activity/:id', to: '/#works' },
  { from: '/contact', to: '/profile' },
  { from: '/_old/*', to: '/' },
  { from: '/docs/ai-booth', to: '/docs/teaching-practice' },
  { from: '/docs/chrome-extension', to: '/docs/chrome-extensions' },
];

const Loading = () => (
  <p className="py-16 text-center text-sm text-gray-600" role="status">
    読み込み中…
  </p>
);

const AppRoutes = () => {
  useGoogleAnalytics();

  return (
    <>
      <ScrollManager />
      <MigrationNotice />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Hub />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/docs/:id" element={<Document />} />
            {LEGACY_REDIRECTS.map((redirect) => (
              <Route
                key={redirect.from}
                path={redirect.from}
                element={<Navigate to={redirect.to} replace />}
              />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
};

function App() {
  useEffect(() => {
    // 本番環境でのみ Google Analytics を読み込む
    if (import.meta.env.PROD) {
      initGA();
    }
  }, []);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;

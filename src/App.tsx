import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, Suspense, lazy } from 'react';

// 分析・最適化ユーティリティのインポート
import { initGA, useGoogleAnalytics } from './utils/analytics';
import { initializePerformanceOptimizations } from './utils/coreWebVitals';
import { initializeSEOAnalytics } from './utils/seoAnalytics';

// コンテキストのインポート
import { ProjectProvider } from './contexts/ProjectContext';
import ScrollToTop from './components/ScrollToTop';
import MigrationNotice from './components/MigrationNotice';

// ===== 新しいページ（リニューアル後） =====
const Hub = lazy(() => import('./pages/Hub'));
const Profile = lazy(() => import('./pages/Profile'));
const Document = lazy(() => import('./pages/Document'));

// ローディングコンポーネント
const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-12">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
  </div>
);

// Hub用レイアウト（ヘッダー・フッターなし）
const HubLayout = () => {
  useGoogleAnalytics();

  return (
    <ProjectProvider>
      <ScrollToTop />
      <MigrationNotice />
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* ===== 新しいルート ===== */}
          <Route path="/" element={<Hub />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/docs/:id" element={<Document />} />

          {/* ===== 旧ルート（リダイレクト） ===== */}
          <Route path="/about" element={<Navigate to="/" replace />} />
          <Route path="/skills" element={<Navigate to="/" replace />} />
          <Route path="/experience" element={<Navigate to="/" replace />} />
          <Route path="/vision" element={<Navigate to="/" replace />} />
          <Route path="/works" element={<Navigate to="/" replace />} />
          <Route path="/contact" element={<Navigate to="/" replace />} />
          <Route path="/_old/*" element={<Navigate to="/" replace />} />

          {/* 旧詳細ルート → 新ルートにリダイレクト */}
          <Route
            path="/works/:id"
            element={<Navigate to="/docs/sleep-buster" replace />}
          />
          <Route
            path="/activity/:id"
            element={<Navigate to="/docs/robocup-home" replace />}
          />
        </Routes>
      </Suspense>
    </ProjectProvider>
  );
};

function App() {
  useEffect(() => {
    // 本番環境でのみGoogle Analyticsを初期化
    if (import.meta.env.PROD) {
      initGA();
    }

    // パフォーマンス最適化の初期化
    initializePerformanceOptimizations();

    // SEO分析の初期化
    initializeSEOAnalytics();
  }, []);

  return (
    <BrowserRouter>
      <HubLayout />
    </BrowserRouter>
  );
}

export default App;

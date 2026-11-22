import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

/**
 * 見つからないページ
 */
const NotFound = () => (
  <div className="mx-auto max-w-3xl px-4 py-20 text-center">
    <SEO
      title="ページが見つかりません"
      description="お探しのページは見つかりませんでした。"
      path="/404"
    />
    <p className="font-mono text-5xl font-bold text-gray-900">404</p>
    <h1 className="mt-4 text-xl font-semibold text-gray-900">
      ページが見つかりません
    </h1>
    <p className="mt-2 text-gray-700">
      URLが変わったか、ページが削除された可能性があります。
    </p>
    <Link
      to="/#works"
      className="mt-8 inline-block rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-700"
    >
      作品・活動の一覧へ
    </Link>
  </div>
);

export default NotFound;

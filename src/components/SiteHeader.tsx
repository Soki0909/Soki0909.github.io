import { Link, NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { label: '受賞・発表', to: '/#awards' },
  { label: '作品・活動', to: '/#works' },
  { label: '数学・創作', to: '/#gallery' },
  { label: 'プロフィール', to: '/profile' },
];

/**
 * 全ページ共通のヘッダー
 * スマートフォンではナビゲーションを横にスクロールできるようにする
 */
const SiteHeader = () => {
  return (
    <>
      <a href="#main" className="skip-link">
        本文へ移動
      </a>
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <div className="mx-auto flex h-14 max-w-5xl items-center gap-4 px-4">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 font-semibold text-gray-900"
          >
            <img
              src="/assets/icons/logo.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 rounded"
            />
            <span>久米 蒼輝</span>
          </Link>
          <nav aria-label="サイト内" className="min-w-0 flex-1">
            <ul className="no-scrollbar flex gap-1 overflow-x-auto text-sm md:justify-end">
              {NAV_ITEMS.map((item) => (
                <li key={item.to} className="shrink-0">
                  {item.to.startsWith('/#') ? (
                    <Link
                      to={item.to}
                      className="block rounded-md px-2.5 py-1.5 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `block rounded-md px-2.5 py-1.5 hover:bg-gray-100 ${
                          isActive
                            ? 'bg-gray-100 font-medium text-gray-900'
                            : 'text-gray-700 hover:text-gray-900'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};

export default SiteHeader;

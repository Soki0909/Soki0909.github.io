import profile from '../data/profile.json';

/**
 * 全ページ共通のフッター（連絡先）
 */
const SiteFooter = () => {
  const links = Array.isArray(profile.links) ? profile.links : [];

  return (
    <footer className="mt-20 bg-gray-900 px-4 py-12 text-gray-300">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-mono text-sm text-gray-400">
          <span className="text-sky-300">def</span>{' '}
          <span className="text-yellow-300">contact</span>():
        </h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-[8rem_1fr]">
          <dt className="text-gray-400">メール</dt>
          <dd>
            <a
              href={`mailto:${profile.email}`}
              className="text-emerald-300 underline-offset-4 hover:underline"
            >
              {profile.email}
            </a>
          </dd>
          <dt className="text-gray-400">リンク</dt>
          <dd className="flex flex-wrap gap-x-4 gap-y-1">
            {links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 underline-offset-4 hover:underline"
              >
                {link.label}
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
            ))}
          </dd>
        </dl>
        <p className="mt-8 border-t border-gray-700 pt-4 text-xs text-gray-400">
          © 2024-2026 KUME Soki. Built with React, TypeScript, Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default SiteFooter;

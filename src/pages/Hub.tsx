import { Link } from 'react-router-dom';
import profile from '../data/profile.json';
import SEO from '../components/SEO';
import { SITE_NAME, SITE_URL } from '../utils/site';
import SectionHeading from '../components/SectionHeading';
import EntryCard from '../components/EntryCard';
import EntryExplorer from '../components/EntryExplorer';
import AwardList from '../components/AwardList';
import GalleryCard from '../components/GalleryCard';
import WaveDivider from '../components/WaveDivider';
import {
  domains,
  getAllEntries,
  getDomainCounts,
  getFeaturedEntries,
} from '../hooks/useEntries';
import { useWritings } from '../hooks/useWritings';
import { useGallery } from '../hooks/useGallery';
import { getDomainStyle } from '../utils/domainStyle';

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name.replace(' ', ''),
  alternateName: profile.nameEn,
  url: SITE_URL,
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: '金沢工業大学',
    url: 'https://www.kanazawa-it.ac.jp/',
  },
  sameAs: profile.links.map((link) => link.url),
};

/**
 * トップページ
 * 人物像 → 活動の領域 → 主な作品 → 受賞・発表 → 一覧 → 執筆・数学・趣味 の順に、
 * 概要から詳細へ進めるように並べる
 */
const Hub = () => {
  const featured = getFeaturedEntries();
  const counts = getDomainCounts();
  const allEntries = getAllEntries();
  const { items: writings, hasWritings } = useWritings();
  const {
    categories,
    items: galleryItems,
    hasItems: hasGallery,
  } = useGallery();

  return (
    <>
      <SEO
        title={SITE_NAME}
        description="金沢工業大学 情報工学科4年 久米蒼輝のポートフォリオ。ハッカソンでのチーム開発、個人開発、イベントの企画・運営、教育実習と学習支援、数学と創作の活動をまとめている。"
        path="/"
        jsonLd={PERSON_JSON_LD}
      />

      {/* ===== 人物の紹介 ===== */}
      <section className="relative overflow-hidden border-b border-gray-200">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: "url('/assets/svg/math-scatter.svg')",
            backgroundRepeat: 'repeat',
            backgroundSize: '600px 600px',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-5xl px-4 py-12 md:py-16">
          <p className="animate-fade-in-up font-mono text-sm text-gray-600">
            <span className="text-blue-700">AUTHOR</span> ={' '}
            <span className="text-emerald-700">"{profile.nameEn}"</span>
          </p>
          <h1
            className="animate-fade-in-up mt-3 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl"
            style={{ animationDelay: '0.08s' }}
          >
            {profile.name}
          </h1>
          <div
            className="animate-fade-in-up mt-4 space-y-1 text-gray-800"
            style={{ animationDelay: '0.16s' }}
          >
            <p className="font-medium">{profile.affiliation}</p>
            <p className="text-sm text-gray-700">{profile.nextStep}</p>
          </div>
          <div
            className="animate-fade-in-up mt-6 max-w-3xl space-y-3 leading-relaxed text-gray-800"
            style={{ animationDelay: '0.24s' }}
          >
            {profile.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/#works"
              className="rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-700"
            >
              作品・活動を見る
            </Link>
            <Link
              to="/profile"
              className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-50"
            >
              プロフィールを見る
            </Link>
          </div>

          <ul
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm"
            aria-label="外部のページ"
          >
            {profile.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 underline-offset-4 hover:text-gray-900 hover:underline"
                >
                  {link.label}
                  <span className="sr-only">（新しいタブで開く）</span>
                </a>
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {profile.keyFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-lg border border-gray-200 bg-white/90 p-4"
              >
                <dt className="text-xs font-medium text-gray-600">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-2xl font-bold text-gray-900">
                  {fact.value}
                </dd>
                {'note' in fact && fact.note && (
                  <dd className="mt-1 text-xs leading-snug text-gray-600">
                    {fact.note}
                  </dd>
                )}
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-gray-600">{profile.keyFactsAsOf}</p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4">
        {/* ===== 活動の領域 ===== */}
        <section className="pt-14" aria-labelledby="domains">
          <SectionHeading
            id="domains"
            label="Areas"
            title="活動の領域"
            description={`開発だけでなく、運営、教育、学業、創作にも取り組んできた。${allEntries.length}件の作品・活動を6つの分野に分けている。`}
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {domains.map((domain) => {
              const style = getDomainStyle(domain.id);
              return (
                <li key={domain.id}>
                  <Link
                    to={`/?domain=${domain.id}#works`}
                    className={`block h-full rounded-lg border border-gray-200 border-l-4 ${style.accent} bg-white p-4 hover:shadow-md`}
                  >
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-gray-900">
                        {domain.label}
                      </span>
                      <span className="text-sm text-gray-600">
                        {counts[domain.id]}件
                      </span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-gray-700">
                      {domain.description}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ===== 主な作品・活動 ===== */}
        <section className="pt-16" aria-labelledby="featured">
          <SectionHeading
            id="featured"
            label="Highlights"
            title="主な作品・活動"
            description="チームの作品では、本人が担当した範囲を「担当」に示した。詳しい分担は各ページにまとめている。"
          />
          <ul className="grid gap-4 md:grid-cols-2">
            {featured.map((item) => (
              <li key={item.id}>
                <EntryCard item={item} showTags={false} />
              </li>
            ))}
          </ul>
        </section>

        {/* ===== 受賞・発表 ===== */}
        <section className="pt-16" aria-labelledby="awards">
          <SectionHeading
            id="awards"
            label="Awards & Presentations"
            title="受賞・発表"
            description="受賞はいずれもチームとしての成果。本人の担当は、各作品のページで確かめられる。"
          />
          <AwardList />
        </section>

        <WaveDivider className="mt-8" />

        {/* ===== 作品・活動の一覧 ===== */}
        <section className="pt-8" aria-labelledby="works">
          <SectionHeading
            id="works"
            label="Works & Activities"
            title="作品・活動の一覧"
            description="分野で絞り込んだり、技術名などのキーワードで探したりできる。新しい順に、年ごとに並べている。"
          />
          <EntryExplorer />
        </section>

        <WaveDivider className="mt-8" />

        {/* ===== 執筆 ===== */}
        <section className="pt-8" aria-labelledby="writings">
          <SectionHeading id="writings" label="Writings" title="執筆" />
          {hasWritings ? (
            <ul className="space-y-3">
              {writings.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg border border-gray-200 bg-white p-4 hover:shadow-md"
                  >
                    <span className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded bg-purple-50 px-2 py-0.5 font-medium text-purple-800">
                        {item.platform}
                      </span>
                      <time
                        dateTime={item.date}
                        className="font-mono text-gray-600"
                      >
                        {item.date}
                      </time>
                    </span>
                    <span className="mt-2 block font-semibold text-gray-900">
                      {item.title}
                      <span className="ml-1 text-gray-500" aria-hidden="true">
                        ↗
                      </span>
                      <span className="sr-only">（新しいタブで開く）</span>
                    </span>
                    {item.description && (
                      <span className="mt-1 block text-sm text-gray-700">
                        {item.description}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-600">記事はまだありません。</p>
          )}
        </section>

        {/* ===== 数学・アルゴリズムの動画 ===== */}
        <section className="pt-16" aria-labelledby="gallery">
          <SectionHeading
            id="gallery"
            label="Gallery"
            title="数学・アルゴリズムの動画"
            description="PythonのライブラリManimで作った動画。分類を開くと再生できる。軌跡の動画は、教職課程の模擬授業で使った。"
          />
          {hasGallery ? (
            <div className="space-y-3">
              {categories.map((category) => {
                const items = galleryItems.filter(
                  (item) => item.category === category.id
                );
                if (items.length === 0) return null;
                return (
                  <details
                    key={category.id}
                    className="group rounded-lg border border-gray-200 bg-white"
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-3 p-4 hover:bg-gray-50 [&::-webkit-details-marker]:hidden">
                      <span
                        className="text-sm text-gray-500 transition-transform group-open:rotate-90"
                        aria-hidden="true"
                      >
                        ▶
                      </span>
                      <span className="font-semibold text-gray-900">
                        {category.name}
                      </span>
                      <span className="ml-auto text-sm text-gray-600">
                        {items.length}本
                      </span>
                    </summary>
                    <div className="border-t border-gray-100 p-4">
                      <p className="mb-4 text-sm text-gray-700">
                        {category.description}
                      </p>
                      <div className="grid gap-4 md:grid-cols-2">
                        {items.map((item) => (
                          <GalleryCard key={item.id} item={item} />
                        ))}
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-600">動画はまだありません。</p>
          )}
        </section>

        {/* ===== 趣味・関心 ===== */}
        <section className="pt-16" aria-labelledby="personal">
          <SectionHeading id="personal" label="Personal" title="趣味・関心" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {profile.hobbies.map((hobby) => (
              <li
                key={hobby.title}
                className="rounded-lg border border-gray-200 bg-white p-4"
              >
                <p className="font-semibold text-gray-900">{hobby.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-700">
                  {hobby.body}
                </p>
                {'links' in hobby && Array.isArray(hobby.links) && (
                  <p className="mt-2 flex flex-wrap gap-x-3 text-sm">
                    {hobby.links.map((link) => (
                      <Link
                        key={link.url}
                        to={link.url}
                        className="text-blue-700 underline underline-offset-4 hover:text-blue-900"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
};

export default Hub;

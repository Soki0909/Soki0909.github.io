import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getEntry, getEntryHref } from '../hooks/useEntries';
import { useDetail } from '../hooks/useDetail';
import SEO from '../components/SEO';
import DomainBadge from '../components/DomainBadge';
import EntryCard from '../components/EntryCard';
import NotFound from './NotFound';
import type { DetailData, EntrySummary } from '../types/dataModels';

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-3 text-xl font-bold text-gray-900">{children}</h2>
);

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-gray-800 marker:text-gray-400">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

/** 本人の担当と、ほかのメンバー・担当者の担当を並べる */
const RoleSplit = ({
  detail,
  entry,
}: {
  detail: DetailData;
  entry: EntrySummary;
}) => {
  const mine = Array.isArray(detail.myRole) ? detail.myRole : [];
  const others = Array.isArray(detail.othersRole) ? detail.othersRole : [];
  if (mine.length === 0 && others.length === 0) return null;
  const isTeamWork = others.length > 0;
  return (
    <section aria-labelledby="role">
      <h2 id="role" className="mb-3 text-xl font-bold text-gray-900">
        {isTeamWork ? '担当の範囲' : '取り組んだこと'}
      </h2>
      <div className={`grid gap-4 ${isTeamWork ? 'md:grid-cols-2' : ''}`}>
        {mine.length > 0 && (
          <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4">
            <h3 className="mb-2 font-semibold text-blue-900">
              {isTeamWork ? '本人が担当したこと' : '本人がしたこと'}
            </h3>
            <BulletList items={mine} />
          </div>
        )}
        {isTeamWork && (
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
            <h3 className="mb-2 font-semibold text-gray-900">
              ほかのメンバー・担当者
            </h3>
            <BulletList items={others} />
          </div>
        )}
      </div>
      {entry.domain === 'team' && (
        <p className="mt-2 text-sm text-gray-600">
          チームの成果と本人の担当を分けて書いている。
        </p>
      )}
    </section>
  );
};

const DetailBody = ({
  detail,
  entry,
}: {
  detail: DetailData;
  entry: EntrySummary;
}) => {
  const facts = Array.isArray(detail.facts) ? detail.facts : [];
  const outcomes = Array.isArray(detail.outcomes) ? detail.outcomes : [];
  const sections = Array.isArray(detail.sections) ? detail.sections : [];
  const tech = Array.isArray(detail.tech) ? detail.tech : [];
  const notes = Array.isArray(detail.notes) ? detail.notes : [];
  const images = Array.isArray(detail.images) ? detail.images : [];
  const videos = Array.isArray(detail.videos) ? detail.videos : [];
  const links = Array.isArray(detail.links) ? detail.links : [];
  const related = (Array.isArray(detail.related) ? detail.related : [])
    .map((id) => getEntry(id))
    .filter((item): item is EntrySummary => item !== undefined);

  return (
    <div className="space-y-12">
      {facts.length > 0 && (
        <dl className="grid gap-x-6 gap-y-3 rounded-lg border border-gray-200 bg-white p-4 sm:grid-cols-[9rem_1fr]">
          {facts.map((fact) => (
            <div key={fact.label} className="contents">
              <dt className="text-sm font-medium text-gray-600">
                {fact.label}
              </dt>
              <dd className="text-gray-900">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <section aria-labelledby="overview">
        <h2 id="overview" className="mb-3 text-xl font-bold text-gray-900">
          概要
        </h2>
        <p className="leading-relaxed text-gray-800">{detail.overview}</p>
      </section>

      {outcomes.length > 0 && (
        <section aria-labelledby="outcomes">
          <h2 id="outcomes" className="mb-3 text-xl font-bold text-gray-900">
            成果
          </h2>
          <ul className="space-y-2">
            {outcomes.map((outcome) => (
              <li
                key={outcome}
                className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-gray-900"
              >
                {outcome}
              </li>
            ))}
          </ul>
        </section>
      )}

      <RoleSplit detail={detail} entry={entry} />

      {sections.map((section) => (
        <section key={section.heading}>
          <H2>{section.heading}</H2>
          {section.body && (
            <p className="leading-relaxed text-gray-800">{section.body}</p>
          )}
          {Array.isArray(section.items) && section.items.length > 0 && (
            <div className={section.body ? 'mt-3' : ''}>
              <BulletList items={section.items} />
            </div>
          )}
        </section>
      ))}

      {tech.length > 0 && (
        <section>
          <H2>使った技術</H2>
          <dl className="space-y-3">
            {tech.map((group) => (
              <div key={group.label}>
                <dt className="text-sm font-medium text-gray-600">
                  {group.label}
                </dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {group.items.map((techItem) => (
                    <span
                      key={techItem}
                      className="rounded-full bg-blue-50 px-2.5 py-0.5 text-sm text-blue-900"
                    >
                      {techItem}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {(images.length > 0 || videos.length > 0 || detail.youtube) && (
        <section>
          <H2>画像・動画</H2>
          {detail.youtube && (
            <div className="mb-4 aspect-video overflow-hidden rounded-lg">
              <iframe
                src={detail.youtube}
                title={`${entry.title}の動画`}
                className="h-full w-full"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
          {videos.map((video) => (
            <video
              key={video}
              src={video}
              controls
              preload="none"
              playsInline
              className="mb-4 w-full rounded-lg bg-gray-900"
              style={{ maxHeight: '70vh' }}
              aria-label={`${entry.title}のデモ動画`}
            >
              お使いのブラウザは動画の再生に対応していません。
            </video>
          ))}
          {images.length > 0 && (
            <ul className="grid gap-4 sm:grid-cols-2">
              {images.map((image) => (
                <li key={image.src}>
                  <figure>
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full rounded-lg border border-gray-200"
                    />
                    <figcaption className="mt-1 text-sm text-gray-600">
                      {image.alt}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {notes.length > 0 && (
        <section aria-labelledby="notes">
          <h2 id="notes" className="mb-3 text-xl font-bold text-gray-900">
            数値と表記について
          </h2>
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm">
            <BulletList items={notes} />
          </div>
        </section>
      )}

      {links.length > 0 && (
        <section>
          <H2>リンク</H2>
          <ul className="flex flex-wrap gap-2">
            {links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50"
                >
                  {link.label}
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">（新しいタブで開く）</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section>
          <H2>関連する作品・活動</H2>
          <ul className="grid gap-4 md:grid-cols-2">
            {related.map((item) => (
              <li key={item.id}>
                <EntryCard item={item} showTags={false} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

/**
 * 作品・活動の詳細ページ
 */
const Document = () => {
  const { id } = useParams<{ id: string }>();
  const entry = id ? getEntry(id) : undefined;
  const { detail, loading } = useDetail(entry?.hasDetail ? id : undefined);

  if (!entry || !entry.hasDetail) {
    return <NotFound />;
  }

  const awards = Array.isArray(entry.awards) ? entry.awards : [];
  const backHref = `/?domain=${entry.domain}#works`;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <SEO
        title={entry.title}
        description={entry.summary}
        path={`/docs/${entry.id}`}
        type="article"
      />

      <nav aria-label="パンくずリスト" className="text-sm">
        <ol className="flex flex-wrap items-center gap-1 text-gray-600">
          <li>
            <Link
              to="/"
              className="underline-offset-4 hover:text-gray-900 hover:underline"
            >
              トップ
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              to={backHref}
              className="underline-offset-4 hover:text-gray-900 hover:underline"
            >
              作品・活動
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-gray-900">
            {entry.title}
          </li>
        </ol>
      </nav>

      <header className="mt-6 border-b border-gray-200 pb-8">
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
          <DomainBadge domain={entry.domain} />
          <span>{entry.period}</span>
          {entry.status && (
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
              {entry.status}
            </span>
          )}
        </div>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
          {entry.title}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-gray-700">
          {entry.summary}
        </p>
        {awards.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="受賞・選出">
            {awards.map((award) => (
              <li
                key={award}
                className="rounded-md bg-amber-50 px-2.5 py-1 text-sm font-medium text-amber-900 ring-1 ring-inset ring-amber-200"
              >
                {award}
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="mt-8">
        {loading ? (
          <p
            className="rounded-lg bg-gray-50 p-8 text-center text-gray-600"
            role="status"
          >
            読み込み中…
          </p>
        ) : detail ? (
          <DetailBody detail={detail} entry={entry} />
        ) : (
          <p className="rounded-lg bg-gray-50 p-8 text-center text-gray-600">
            詳細を読み込めなかった。
            {getEntryHref(entry) && (
              <Link to="/" className="ml-1 underline">
                トップへ戻る
              </Link>
            )}
          </p>
        )}
      </div>

      <div className="mt-16 border-t border-gray-200 pt-6">
        <Link
          to={backHref}
          className="text-sm text-gray-700 underline-offset-4 hover:text-gray-900 hover:underline"
        >
          ← 作品・活動の一覧へ戻る
        </Link>
      </div>
    </article>
  );
};

export default Document;

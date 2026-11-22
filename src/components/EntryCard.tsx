import { Link } from 'react-router-dom';
import type { EntrySummary } from '../types/dataModels';
import { getEntryHref } from '../hooks/useEntries';
import { getDomainStyle } from '../utils/domainStyle';
import DomainBadge from './DomainBadge';

interface EntryCardProps {
  item: EntrySummary;
  /** 見出しの階層（一覧の中の位置に合わせる） */
  headingLevel?: 'h3' | 'h4';
  /** タグを表示するか */
  showTags?: boolean;
}

/**
 * 作品・活動の1件を表示するカード
 * カード全体がリンクになり、担当と受賞を一目で分かるようにする
 */
const EntryCard = ({
  item,
  headingLevel = 'h3',
  showTags = true,
}: EntryCardProps) => {
  const href = getEntryHref(item);
  const style = getDomainStyle(item.domain);
  const Heading = headingLevel;
  const isExternal = href?.startsWith('http');
  const awards = Array.isArray(item.awards) ? item.awards : [];
  const tags = Array.isArray(item.tags) ? item.tags : [];

  const body = (
    <>
      <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
        <DomainBadge domain={item.domain} />
        <span>{item.period}</span>
        {item.status && (
          <span className="rounded-full bg-gray-100 px-2 py-0.5 font-medium text-gray-700">
            {item.status}
          </span>
        )}
      </div>
      <Heading className="mt-2 text-lg font-semibold leading-snug text-gray-900 group-hover:text-blue-700">
        {item.title}
        {isExternal && (
          <span className="ml-1 text-sm text-gray-500" aria-hidden="true">
            ↗
          </span>
        )}
      </Heading>
      <p className="mt-1 text-sm leading-relaxed text-gray-700">
        {item.summary}
      </p>
      {item.role && (
        <p className="mt-2 text-sm leading-relaxed text-gray-700">
          <span className="font-semibold text-gray-900">担当：</span>
          {item.role}
        </p>
      )}
      {awards.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="受賞・選出">
          {awards.map((award) => (
            <li
              key={award}
              className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-900 ring-1 ring-inset ring-amber-200"
            >
              {award}
            </li>
          ))}
        </ul>
      )}
      {showTags && tags.length > 0 && (
        <ul
          className="mt-3 flex flex-wrap gap-1.5"
          aria-label="技術・キーワード"
        >
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </>
  );

  const className = `group block h-full rounded-lg border border-gray-200 border-l-4 ${style.accent} bg-white p-4 transition-shadow duration-300 hover:shadow-md`;

  if (!href) {
    return <div className={className}>{body}</div>;
  }
  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {body}
        <span className="sr-only">（GitHubを新しいタブで開く）</span>
      </a>
    );
  }
  return (
    <Link to={href} className={className}>
      {body}
    </Link>
  );
};

export default EntryCard;

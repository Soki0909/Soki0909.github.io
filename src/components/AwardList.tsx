import { Link } from 'react-router-dom';
import { getAwards } from '../hooks/useEntries';
import { formatYearMonth } from '../utils/domainStyle';
import type { AwardItem } from '../types/dataModels';

const KIND_LABEL: Record<AwardItem['kind'], string> = {
  award: '受賞',
  selection: '選出',
  presentation: '発表・展示',
};

const KIND_STYLE: Record<AwardItem['kind'], string> = {
  award: 'bg-amber-50 text-amber-900 ring-amber-200',
  selection: 'bg-sky-50 text-sky-900 ring-sky-200',
  presentation: 'bg-gray-100 text-gray-800 ring-gray-200',
};

/**
 * 受賞・発表・選出の一覧（新しい順）
 */
const AwardList = () => {
  const awards = getAwards();

  return (
    <ol className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
      {awards.map((award) => (
        <li
          key={`${award.date}-${award.event}`}
          className="grid gap-1 p-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4"
        >
          <div className="flex items-center gap-2 sm:block">
            <time
              dateTime={award.date}
              className="font-mono text-sm text-gray-600"
            >
              {formatYearMonth(award.date)}
            </time>
            <span
              className={`rounded px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset sm:mt-1 sm:inline-block ${KIND_STYLE[award.kind]}`}
            >
              {KIND_LABEL[award.kind]}
            </span>
          </div>
          <div>
            <p className="font-semibold text-gray-900">{award.event}</p>
            <p className="text-gray-900">{award.result}</p>
            <p className="mt-1 text-sm text-gray-700">
              作品・チーム：
              {award.entryId ? (
                <Link
                  to={`/docs/${award.entryId}`}
                  className="text-blue-700 underline underline-offset-4 hover:text-blue-900"
                >
                  {award.work}
                </Link>
              ) : (
                award.work
              )}
            </p>
            {award.note && (
              <p className="mt-1 text-sm text-gray-600">{award.note}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
};

export default AwardList;

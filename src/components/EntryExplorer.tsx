import { useId, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  domains,
  getAllEntries,
  getDomainCounts,
  isDomain,
  matchesQuery,
} from '../hooks/useEntries';
import type { EntrySummary } from '../types/dataModels';
import EntryCard from './EntryCard';

/**
 * 作品・活動の一覧
 * 分野での絞り込みとキーワード検索ができ、結果は年ごとにまとめて表示する
 * 分野の選択はURL（?domain=）に残し、共有や戻る操作で保てるようにする
 */
const EntryExplorer = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const domainParam = searchParams.get('domain');
  const activeDomain = isDomain(domainParam) ? domainParam : 'all';
  const [query, setQuery] = useState('');
  const searchId = useId();

  const counts = useMemo(() => getDomainCounts(), []);
  const allEntries = getAllEntries();

  const filtered = useMemo(
    () =>
      allEntries.filter(
        (item) =>
          (activeDomain === 'all' || item.domain === activeDomain) &&
          matchesQuery(item, query)
      ),
    [allEntries, activeDomain, query]
  );

  // 年ごとにまとめる（新しい年から）
  const groups = useMemo(() => {
    const map = new Map<string, EntrySummary[]>();
    filtered.forEach((item) => {
      const year = item.sortDate.slice(0, 4);
      const list = map.get(year) ?? [];
      list.push(item);
      map.set(year, list);
    });
    return [...map.entries()];
  }, [filtered]);

  const selectDomain = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') {
      next.delete('domain');
    } else {
      next.set('domain', value);
    }
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  const filterButtons = [
    { id: 'all', label: 'すべて', count: allEntries.length },
    ...domains.map((domain) => ({
      id: domain.id,
      label: domain.label,
      count: counts[domain.id],
    })),
  ];

  const activeInfo = domains.find((domain) => domain.id === activeDomain);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div
          role="group"
          aria-label="分野で絞り込む"
          className="flex flex-wrap gap-2"
        >
          {filterButtons.map((button) => {
            const isActive = activeDomain === button.id;
            return (
              <button
                key={button.id}
                type="button"
                onClick={() => selectDomain(button.id)}
                aria-pressed={isActive}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {button.label}
                <span
                  className={
                    isActive ? 'ml-1 text-gray-300' : 'ml-1 text-gray-500'
                  }
                >
                  {button.count}
                </span>
              </button>
            );
          })}
        </div>
        <div className="sm:w-64">
          <label htmlFor={searchId} className="sr-only">
            キーワードで探す
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="キーワードで探す（例：BLE、数学）"
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus:border-blue-500"
          />
        </div>
      </div>

      {activeInfo && (
        <p className="mt-4 text-sm text-gray-700">{activeInfo.description}</p>
      )}

      <p className="mt-4 text-sm text-gray-600" aria-live="polite">
        {filtered.length}件を表示中
      </p>

      {groups.length === 0 ? (
        <p className="mt-6 rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-600">
          条件に合う作品・活動はありません。絞り込みやキーワードを変えてください。
        </p>
      ) : (
        <div className="mt-4 space-y-10">
          {groups.map(([year, items]) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <h3
                id={`year-${year}`}
                className="sticky top-14 z-10 -mx-4 bg-white/95 px-4 py-2 font-mono text-sm font-semibold text-gray-600 backdrop-blur"
              >
                {year}
              </h3>
              <ul className="mt-2 grid gap-4 md:grid-cols-2">
                {items.map((item) => (
                  <li key={item.id}>
                    <EntryCard item={item} headingLevel="h4" />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

export default EntryExplorer;

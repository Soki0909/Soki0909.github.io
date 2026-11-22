import entriesData from '../data/entries.json';
import awardsData from '../data/awards.json';
import type {
  AwardItem,
  AwardsData,
  Domain,
  DomainInfo,
  EntriesData,
  EntrySummary,
} from '../types/dataModels';

const data = entriesData as EntriesData;
const awards = awardsData as AwardsData;

/** 新しい順に並べた一覧 */
const sortedEntries: EntrySummary[] = Array.isArray(data.items)
  ? [...data.items].sort((a, b) => b.sortDate.localeCompare(a.sortDate))
  : [];

export const domains: DomainInfo[] = Array.isArray(data.domains)
  ? data.domains
  : [];

export const getAllEntries = (): EntrySummary[] => sortedEntries;

export const getEntry = (id: string): EntrySummary | undefined =>
  sortedEntries.find((item) => item.id === id);

export const getDomain = (id: Domain): DomainInfo | undefined =>
  domains.find((domain) => domain.id === id);

export const isDomain = (value: string | null): value is Domain =>
  value !== null && domains.some((domain) => domain.id === value);

export const getFeaturedEntries = (): EntrySummary[] =>
  sortedEntries.filter((item) => item.featured);

/** 分野ごとの件数 */
export const getDomainCounts = (): Record<Domain, number> => {
  const counts = {
    team: 0,
    solo: 0,
    org: 0,
    edu: 0,
    study: 0,
    creative: 0,
  } as Record<Domain, number>;
  sortedEntries.forEach((item) => {
    counts[item.domain] += 1;
  });
  return counts;
};

/** 受賞・発表（新しい順） */
export const getAwards = (): AwardItem[] =>
  Array.isArray(awards.items)
    ? [...awards.items].sort((a, b) => b.date.localeCompare(a.date))
    : [];

/** 一覧の項目を開くときの行き先 */
export const getEntryHref = (item: EntrySummary): string | undefined => {
  if (item.hasDetail) return `/docs/${item.id}`;
  return item.link;
};

/** 検索語に一致するか（タイトル・概要・担当・タグ・受賞） */
export const matchesQuery = (item: EntrySummary, query: string): boolean => {
  const q = query.trim().toLowerCase();
  if (q === '') return true;
  const haystack = [
    item.title,
    item.summary,
    item.role ?? '',
    item.period,
    ...(item.tags ?? []),
    ...(item.awards ?? []),
  ]
    .join(' ')
    .toLowerCase();
  return q
    .split(/\s+/)
    .filter((word) => word !== '')
    .every((word) => haystack.includes(word));
};

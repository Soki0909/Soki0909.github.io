import type { Domain } from '../types/dataModels';

interface DomainStyle {
  /** バッジの背景と文字の色 */
  badge: string;
  /** カード左端の線の色 */
  accent: string;
  /** 小さな印の色 */
  dot: string;
}

/**
 * 分野ごとの色
 * 文字は濃い色（-800）にして、白い背景との差を十分に取る
 */
const STYLES: Record<Domain, DomainStyle> = {
  team: {
    badge: 'bg-blue-50 text-blue-800 ring-blue-200',
    accent: 'border-l-blue-500',
    dot: 'bg-blue-500',
  },
  solo: {
    badge: 'bg-violet-50 text-violet-800 ring-violet-200',
    accent: 'border-l-violet-500',
    dot: 'bg-violet-500',
  },
  org: {
    badge: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
    accent: 'border-l-emerald-500',
    dot: 'bg-emerald-500',
  },
  edu: {
    badge: 'bg-amber-50 text-amber-900 ring-amber-200',
    accent: 'border-l-amber-500',
    dot: 'bg-amber-500',
  },
  study: {
    badge: 'bg-cyan-50 text-cyan-900 ring-cyan-200',
    accent: 'border-l-cyan-600',
    dot: 'bg-cyan-600',
  },
  creative: {
    badge: 'bg-rose-50 text-rose-800 ring-rose-200',
    accent: 'border-l-rose-500',
    dot: 'bg-rose-500',
  },
};

export const getDomainStyle = (domain: Domain): DomainStyle => STYLES[domain];

/** YYYY-MM を「2026年8月」の形にする */
export const formatYearMonth = (value: string): string => {
  const [year, month] = value.split('-');
  if (!year || !month) return value;
  return `${year}年${Number(month)}月`;
};

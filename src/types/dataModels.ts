/**
 * ポートフォリオのデータ型
 *
 * 一覧（entries.json）と詳細（details/*.json）を分けて持つ。
 * 一覧は全件をトップページで使い、詳細は各ページを開いたときにだけ読み込む。
 */

/** 活動の分野（一覧の絞り込みに使う） */
export type Domain = 'team' | 'solo' | 'org' | 'edu' | 'study' | 'creative';

/** 分野の表示情報 */
export interface DomainInfo {
  id: Domain;
  label: string;
  description: string;
}

/** 一覧に載せる1件分の要約 */
export interface EntrySummary {
  id: string;
  title: string;
  /** 表示用の時期（例: 2026年8月〜） */
  period: string;
  /** 並べ替え用の年月（YYYY-MM） */
  sortDate: string;
  domain: Domain;
  summary: string;
  /** 自分の担当を1行で示す */
  role?: string;
  /** 受賞・選出の短い表記 */
  awards?: string[];
  /** 継続中・開催予定などの状態 */
  status?: string;
  tags: string[];
  /** トップの「主な作品・活動」に出す */
  featured?: boolean;
  /** 詳細ページ（/docs/:id）があるか */
  hasDetail: boolean;
  /** 詳細ページがない場合の行き先（ページ内リンクも可） */
  link?: string;
}

export interface EntriesData {
  domains: DomainInfo[];
  items: EntrySummary[];
}

/** ラベルと値の組（時期・チームなど） */
export interface Fact {
  label: string;
  value: string;
}

export interface LinkItem {
  label: string;
  url: string;
}

export interface ImageItem {
  src: string;
  alt: string;
}

/** 詳細ページの自由な節 */
export interface DetailSection {
  heading: string;
  body?: string;
  items?: string[];
}

export interface TechGroup {
  label: string;
  items: string[];
}

/** 詳細ページのデータ */
export interface DetailData {
  id: string;
  facts?: Fact[];
  overview: string;
  /** 成果・受賞 */
  outcomes?: string[];
  /** 自分が担当したこと */
  myRole?: string[];
  /** ほかのメンバー・担当者が担ったこと */
  othersRole?: string[];
  sections?: DetailSection[];
  tech?: TechGroup[];
  /** 数値や表記についての注記 */
  notes?: string[];
  images?: ImageItem[];
  videos?: string[];
  /** YouTube の埋め込みURL */
  youtube?: string;
  links?: LinkItem[];
  /** 関連する一覧の id */
  related?: string[];
}

/** 受賞・発表・選出の1件 */
export interface AwardItem {
  /** YYYY-MM */
  date: string;
  event: string;
  result: string;
  work: string;
  entryId?: string;
  note?: string;
  kind: 'award' | 'selection' | 'presentation';
}

export interface AwardsData {
  items: AwardItem[];
}

/** 執筆記事 */
export interface WritingItem {
  id: string;
  title: string;
  platform: string;
  url: string;
  date: string;
  tags?: string[];
  description?: string;
}

export interface WritingsData {
  items: WritingItem[];
}

/** ギャラリー（Manim動画） */
export interface GalleryCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  comment: string;
  video: string;
  tags?: string[];
  date: string;
}

export interface GalleryData {
  categories: GalleryCategory[];
  items: GalleryItem[];
}

# ポートフォリオサイト アーキテクチャ

最終更新: 2026年11月22日（情報設計から全面更新）

## 1. 構成

| ルート      | ページ               | 内容                                                                     |
| ----------- | -------------------- | ------------------------------------------------------------------------ |
| `/`         | `pages/Hub.tsx`      | 人物紹介、活動の領域、主な作品、受賞・発表、作品・活動の一覧、執筆、動画 |
| `/profile`  | `pages/Profile.tsx`  | 学歴、学業の数値、教員免許（取得予定）、資格、技術、考え方               |
| `/docs/:id` | `pages/Document.tsx` | 作品・活動の詳細（本人の担当とほかのメンバーの担当を分けて表示）         |
| その他      | `pages/NotFound.tsx` | 404。旧URL（`/works`、`/_old/*` など）は `App.tsx` でリダイレクト        |

```
src/
├── App.tsx                 # ルーティング、旧URLのリダイレクト、共通ヘッダー・フッター
├── pages/                  # Hub / Profile / Document / NotFound
├── components/             # EntryCard, EntryExplorer, AwardList, SEO, SiteHeader など
├── hooks/                  # useEntries（一覧・受賞）, useDetail（詳細の遅延読み込み）など
├── data/
│   ├── entries.json        # 作品・活動の一覧（分野の定義を含む）
│   ├── awards.json         # 受賞・発表・選出
│   ├── profile.json        # プロフィール、学業、資格、技術
│   ├── gallery.json        # Manim動画
│   ├── writings.json       # 執筆記事
│   └── details/{id}.json   # 詳細ページ（entries.json の id と同名）
├── types/dataModels.ts     # すべてのデータ型
└── utils/                  # analytics, domainStyle, site
```

## 2. データの書き方

### entries.json（一覧）

`EntrySummary` 型。主なキー:

- `domain`: `team` / `solo` / `org` / `edu` / `study` / `creative`
- `period`（表示用）と `sortDate`（YYYY-MM、並べ替え用）
- `role`: 本人の担当を1行で。チームの成果を本人の成果として書かない
- `awards`、`status`（継続中・開催予定など）、`featured`（トップの主な作品）
- `hasDetail: true` なら `details/{id}.json` を用意する。`false` のときは `link` を指定できる

### details/{id}.json（詳細）

`DetailData` 型。`facts`、`overview`、`outcomes`、`myRole`、`othersRole`、`sections`、`tech`、`notes`、`images`（`alt` 必須）、`videos`、`youtube`、`links`、`related` を使う。

- `myRole` と `othersRole` を分け、本人が直接実装・担当した範囲だけを `myRole` に書く
- 設定値、概数、本人の記憶による数値、時点のある数値は `notes` に条件を書く
- 開催前のイベントや未確定の結果を実績として書かない

## 3. 掲載しない情報

卒業研究、Swiping Master、水引デザイン支援アプリの構想、Data Dreamersからの依頼、今後の挑戦予定（数学検定1級など）は掲載しない。第三者の個人情報や内部資料の原文も転記しない。

## 4. 品質確認

```bash
npm run format
npm run lint
npm run build
```

`main` への push で GitHub Actions が lint・format チェック・build を行い、GitHub Pages に公開する。

## 5. 表示とアクセシビリティ

- 1列を基本にし、スマートフォン（幅390px）で横スクロールが出ないことを確認する
- 本文へ移動するリンク、フォーカスの表示、`prefers-reduced-motion` への対応を保つ
- 画像は `loading="lazy"`。大きな写真は縮小版（WebP）を参照する

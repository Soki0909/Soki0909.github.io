# Soki0909.github.io - プロジェクト固有ルール

このファイルは、ポートフォリオサイト開発における Gemini の動作指針を定義する。

---

## 1. プロジェクト概要

- **概要**: 久米蒼輝（KUME Soki）のポートフォリオサイト
- **ライブサイト**: [https://soki0909.github.io](https://soki0909.github.io)
- **技術スタック**: React 19 + TypeScript 5.8 + Vite 7 + Tailwind CSS 4
- **アーキテクチャ**: Clean Architecture（5層構造）
- **ホスティング**: GitHub Pages（GitHub Actions でデプロイ）

### ✅ リニューアル完了（2026年1月）

**達成**: 複雑すぎるページを簡略化し、Notionライクな「単一のドキュメントハブ」に統合

- **新構造**: Hub Page (`/`) + Profile (`/profile`) + Document Page (`/docs/:id`)
- **2026年11月の全面更新**: 作品・活動を `entries.json`（一覧）と `details/*.json`（詳細）に再構成。詳細は `ARCHITECTURE.md`
- **デザイン**: 数学記号背景、タイムライン軸線、波形区切り線
- **詳細要件**: `docs/Web_Design_Requirements_Specification.md` を参照

---

## 2. 開発コマンド

```bash
# 開発サーバー起動
npm run dev

# コミット前必須チェック（順番厳守）
npm run format    # Prettier: コードフォーマット
npm run lint      # ESLint: 166ルール適用
npm run build     # TypeScript: 型チェック・ビルド

# ビルド結果プレビュー
npm run preview
```

> [!CAUTION]
> `format`, `lint`, `build` を実行せずにコミットすることは禁止。

---

## 3. プロジェクト構造

```
src/
├── pages/           # Hub, Profile, Document, NotFound
├── components/      # EntryCard, EntryExplorer, AwardList, SEO, SiteHeader 等
├── hooks/           # useEntries, useDetail, useWritings, useGallery
├── data/
│   ├── entries.json     # 作品・活動の一覧（分野の定義を含む）
│   ├── awards.json      # 受賞・発表・選出
│   ├── profile.json     # プロフィール・学業・資格・技術
│   ├── writings.json    # 執筆記事一覧
│   ├── gallery.json     # Manim動画
│   └── details/         # 各項目の詳細データ（担当の分担・画像・リンク）
├── types/           # 型定義層（dataModels.ts）
└── utils/           # analytics, domainStyle, site

public/
└── assets/
    ├── icons/       # logo.png
    └── svg/         # math-scatter.svg, damped-wave.svg
```

---

## 4. コーディング規約

### 命名規則

```typescript
// ✅ 推奨
const MediaPlayer: React.FC = () => {}; // PascalCase: Component
const useMediaPlayer = () => {}; // camelCase: Hook (use prefix)
const MAX_RETRY_COUNT = 3; // UPPER_SNAKE_CASE: 定数
const handlePlayPause = () => {}; // camelCase: Event Handler (handle prefix)

// ❌ 禁止
const mediaPlayer = () => {}; // 小文字コンポーネント
const onClick = () => {}; // 汎用すぎるイベント名
```

### Defensive Programming（必須）

```typescript
// ✅ 必須パターン
const renderItems = () => {
  if (!Array.isArray(activity?.basicInfo)) return null;
  if (activity.basicInfo.length === 0) return null;
  return activity.basicInfo.map((item, index) => (
    <div key={index}>{item.value}</div>
  ));
};

// ❌ 禁止パターン
data.map(item => ...);  // 防御チェックなし
```

### Git Commit規約（Conventional Commits・日本語）

> [!IMPORTANT]
> コミットメッセージは必ず**日本語**で記述すること。

```bash
feat:     # 新機能追加・機能拡張
fix:      # バグ修正・問題解決
refactor: # リファクタリング・構造改善
docs:     # ドキュメント更新
style:    # スタイル・UI調整
chore:    # 設定・依存関係修正
perf:     # パフォーマンス改善

# 例
git commit -m "feat: タイムラインにフィルター機能を追加"
git commit -m "fix: モバイル表示時のレイアウト崩れを修正"
```

---

## 5. Clean Architecture ルール

- **依存方向**: 下向き依存のみ許可（上位層 → 下位層）
- **禁止**: 逆向き依存（データ層がUI層に依存する等）
- **結合**: 型インターフェースを通じた疎結合を維持

```
pages → components → hooks → utils → data/types
```

---

## 6. 品質保証

### Core Web Vitals目標

| 指標 | 目標    | 達成値 |
| ---- | ------- | ------ |
| LCP  | < 2.5s  | ~1.8s  |
| FID  | < 100ms | ~45ms  |
| CLS  | < 0.1   | ~0.05  |

### 型安全性

- TypeScript 100%
- `src/types/dataModels.ts` で型定義を集中管理

---

## 7. 参照ドキュメント

| ファイル                                        | 目的                       |
| ----------------------------------------------- | -------------------------- |
| `README.md`                                     | プロジェクト概要           |
| `ARCHITECTURE.md`                               | 詳細アーキテクチャ設計書   |
| `docs/Web_Design_Requirements_Specification.md` | リニューアル要件定義       |
| `src/types/dataModels.ts`                       | 一覧・詳細データのキー定義 |

---

## 8. データ管理規則（作品・活動の追加）

### 事前調査（必須）

- 外部リポジトリの `README.md`、主催者の公式発表を読み、正式名称・結果・日付を確認する
- イベント名は年度と回まで書く（例: `技育博2025 Vol.6`、`技育博2026 Vol.2`）
- チームの受賞と本人の担当を混同しない。本人が直接担当した範囲だけを `myRole` に書く
- 開催前のイベントや未確定の結果を実績として書かない。設定値・概数・時点のある数値は `notes` に条件を書く
- 卒業研究など、掲載しないと決めた情報は追加しない（`ARCHITECTURE.md` の「掲載しない情報」）

### 作業順序

1. `src/data/entries.json` に1件追加する（キーは `src/types/dataModels.ts` の `EntrySummary`）
2. 詳細ページを作るなら `hasDetail: true` にし、`src/data/details/{id}.json` を作る（キーは `DetailData`）
3. 受賞・発表があれば `src/data/awards.json` に追加する
4. `npm run format` → `npm run lint` → `npm run build`

---

## 9. 環境変数管理

このサイトは **GitHub Pages（静的サイト）** にホストされ、ビルドは **GitHub Actions** で行われる。  
`VITE_*` 変数はビルド時に JS へバンドル（焼き込み）されるため、ランタイムには不要。

### 変数の置き場所

| ファイル                      | 用途                           | git に含める？                   |
| ----------------------------- | ------------------------------ | -------------------------------- |
| `.env.production`             | ローカルビルド用（任意）       | ❌ **禁止**（`.gitignore` 済み） |
| `.env.example`                | 設定項目の一覧（ダミー値のみ） | ✅ 推奨                          |
| **GitHub Repository Secrets** | CI/CD ビルド時の本番値         | — （GitHub UI で管理）           |

### GitHub Secrets への登録手順

1. `Settings` → `Secrets and variables` → `Actions`
2. `New repository secret` をクリック
3. 現在登録が必要なシークレット:

| Secret 名                | 値             | 用途                    |
| ------------------------ | -------------- | ----------------------- |
| `VITE_GA_MEASUREMENT_ID` | `G-XXXXXXXXXX` | Google Analytics 測定ID |

### 禁止事項

> [!CAUTION]
> `.env.production` や `.env.development` などの実際の値が入ったファイルを **git にコミットしない**。  
> 過去に誤ってコミットした履歴がある場合、測定IDの再発行を検討すること。

---

## 10. 緊急時対応

```bash
# 開発環境リセット
rm -rf node_modules package-lock.json
npm install
npm run dev

# 直前のコミットに戻す
git reset --hard HEAD~1
```

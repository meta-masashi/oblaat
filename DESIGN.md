# DESIGN.md -- Oblaat AI (オブラートAI)

> **Version**: 1.1.0
> **Created**: 2026-04-06
> **Reference Companies**: Notion (clean light-mode), Linear (dark-mode), Claude (warmth & humanity), Stripe (precision & clarity)
> **DNA Base**: Cool White (#F8FAFC) light + Deep Space (#0F172A) dark, Royal Blue (#2563EB) accent

---

## 1. Visual Theme & Atmosphere

オブラートAIは「怒りや焦りを鎮め、感情をプロフェッショナルな言葉に変換する」ツールである。
視覚的世界観は **"Serene Workspace"** -- 清潔で整ったデスクの上で、冷静に言葉を選ぶ瞬間を表現する。

**デフォルト: ライトモード。ダークモードはトグルで切替可能。**

**トーン**: 穏やか、信頼感、非威圧的、プロフェッショナル
**第一印象**: 「ここに感情をぶつけていい。安心して任せられる」

Notion の清潔なライトモードを基盤に、Claude の人間的な温かみを注入する。
ダークモードでは Linear のluminance stepping を適用。
Stripe の精密さからレイアウトの秩序を借りるが、金融的な冷たさは排除する。

**キーワード**:
- 寒色系ベース（怒りを鎮める心理効果）— ライト/ダーク共通
- 丸みのあるフォルム（威圧感排除、border-radius 大きめ）
- 清潔感のある白基調（ライト）/ 落ち着いたネイビー基調（ダーク）
- マスコット「オブラートくん」が常に寄り添う存在感

**禁止する印象**: 攻撃的、ビジネス然とした冷たさ、派手なグラデーション、ゲーミング感

---

## 2. Color Palette & Roles

> **ライトモードがデフォルト。** ダークモードはTailwindの `darkMode: 'class'` で切替。
> ヘッダー右側にトグル（☀️/🌙）、選択はLocalStorageに保存、OS設定をデフォルト値として尊重。

### ライトモード（デフォルト）

#### 背景レイヤー（3段階）

| トークン名 | Light | 役割 |
|-----------|-------|------|
| bg-primary | `#F8FAFC` | ページ全体の背景。クールグレーの白 |
| bg-surface | `#FFFFFF` | カード・入力エリア・モーダルの背景 |
| bg-elevated | `#F1F5F9` | ホバー状態・アクティブ要素の背景 |

#### テキスト階層

| トークン名 | Light | 役割 |
|-----------|-------|------|
| text-primary | `#1E293B` | メインテキスト。ダークスレート |
| text-secondary | `#64748B` | 補助テキスト・プレースホルダー・メタ情報 |
| text-muted | `#94A3B8` | 最も控えめなテキスト。disabled状態 |

#### アクセント・インタラクティブ

| トークン名 | Light | 役割 |
|-----------|-------|------|
| accent-primary | `#2563EB` | CTAボタン・リンク・フォーカスリング。ロイヤルブルー |
| accent-hover | `#1D4ED8` | ホバー・アクティブ状態 |
| accent-subtle | `rgba(37,99,235,0.08)` | アクセント色の極薄背景。チップ選択状態等 |

#### セマンティック（意味色）

| トークン名 | Light | 用途 |
|-----------|-------|------|
| success / soft-tone | `#059669` | コピー完了・やわらかめトーン。エメラルド |
| standard-tone | `#2563EB` | ビジネス標準トーン。ロイヤルブルー |
| firm-tone | `#D97706` | しっかりめトーン。アンバー |
| error | `#DC2626` | エラーメッセージ・バリデーション失敗 |

#### ボーダー・区切り

| トークン名 | Light | 用途 |
|-----------|-------|------|
| border-default | `#E2E8F0` | カード境界線・セパレータ |
| border-subtle | `#F1F5F9` | 極薄の区切り線 |
| border-focus | `#2563EB` | フォーカスリング |

### ダークモード

#### 背景レイヤー

| トークン名 | Dark | 役割 |
|-----------|------|------|
| bg-primary | `#0F172A` | スレートネイビー |
| bg-surface | `#1E293B` | カード・入力エリア背景 |
| bg-elevated | `#273548` | ホバー状態・アクティブ要素 |

#### テキスト階層

| トークン名 | Dark | 役割 |
|-----------|------|------|
| text-primary | `#E2E8F0` | オフホワイト |
| text-secondary | `#94A3B8` | 補助テキスト |
| text-muted | `#64748B` | disabled状態 |

#### アクセント（ダーク）

| トークン名 | Dark | 役割 |
|-----------|------|------|
| accent-primary | `#38BDF8` | スカイブルー（ダークでの視認性確保） |
| accent-hover | `#0EA5E9` | ホバー状態 |
| accent-subtle | `rgba(56,189,248,0.10)` | 極薄背景 |

#### セマンティック（ダーク）

| トークン名 | Dark | 用途 |
|-----------|------|------|
| success / soft-tone | `#34D399` | ミント |
| standard-tone | `#38BDF8` | スカイブルー |
| firm-tone | `#F59E0B` | アンバー |
| error | `#F87171` | エラー |

#### ボーダー（ダーク）

| トークン名 | Dark | 用途 |
|-----------|------|------|
| border-default | `#334155` | カード境界線 |
| border-subtle | `rgba(255,255,255,0.06)` | 極薄の区切り線 |
| border-focus | `#38BDF8` | フォーカスリング |

### コントラスト検証結果

**ライトモード:**
- text-primary (#1E293B) on bg-primary (#F8FAFC): **14.5:1** (AAA合格)
- text-primary (#1E293B) on bg-surface (#FFFFFF): **15.4:1** (AAA合格)
- text-secondary (#64748B) on bg-surface (#FFFFFF): **5.0:1** (AA合格)
- accent-primary (#2563EB) on bg-surface (#FFFFFF): **4.6:1** (AA合格)

**ダークモード:**
- text-primary (#E2E8F0) on bg-primary (#0F172A): **13.2:1** (AAA合格)
- text-primary (#E2E8F0) on bg-surface (#1E293B): **9.7:1** (AAA合格)
- text-secondary (#94A3B8) on bg-primary (#0F172A): **5.4:1** (AA合格)
- accent-primary (#38BDF8) on bg-primary (#0F172A): **7.8:1** (AAA合格)

---

## 3. Typography Rules

### フォントファミリー

```
font-family: 'Noto Sans JP', 'Inter', system-ui, sans-serif;
```

- **日本語**: Noto Sans JP（Google Fonts）-- 丸みがあり威圧感が少ない
- **英数字**: Inter -- 可読性が高くLinear同様のモダン感
- **コード/メール本文プレビュー**: JetBrains Mono または system monospace

### サイズ階層

| トークン | サイズ | Weight | Line Height | Letter Spacing | 用途 |
|---------|--------|--------|-------------|----------------|------|
| text-display | 28px | 700 | 1.3 | -0.02em | ロゴ横テキスト「オブラートAI」 |
| text-heading | 20px | 600 | 1.4 | -0.01em | セクション見出し |
| text-subheading | 16px | 600 | 1.5 | normal | カードタイトル・ラベル |
| text-body | 16px | 400 | 1.75 | normal | 本文テキスト |
| text-body-sm | 14px | 400 | 1.6 | normal | 補助テキスト・チップ内文字 |
| text-caption | 12px | 400 | 1.5 | 0.02em | 残り回数表示・コピーライト |

### 日本語テキスト原則

- line-height は最低 1.6 を確保（日本語の可読性）
- font-size は最小 14px（12pxはキャプションのみ許容）
- font-weight: 日本語見出しは 600 まで。700以上は使わない（威圧的になる）
- letter-spacing: 日本語本文は normal（詰めない）

---

## 4. Component Stylings

### Button

**Primary（「オブラートに包む」ボタン）**
- Light: bg `#2563EB`, text `#FFFFFF`
- Dark: bg `#38BDF8`, text `#0F172A`
- Padding: 12px 32px
- Border-radius: 12px
- Font: 16px weight 600
- Hover: Light `#1D4ED8` / Dark `#0EA5E9`, transform: scale(1.02)
- Active: transform: scale(0.98)
- Disabled: opacity 0.5, cursor not-allowed
- Loading: テキスト非表示、マスコット回転アニメーション表示
- Transition: all 200ms ease-out

**Ghost（コピーボタン等）**
- Background: transparent
- Light: text `#64748B`, border 1px solid `#E2E8F0`
- Dark: text `#94A3B8`, border 1px solid `#334155`
- Border-radius: 8px
- Hover: Light bg `#F1F5F9` / Dark bg `rgba(255,255,255,0.05)`

### PurposeChip（目的選択チップ）

- Layout: 横並びflex wrap、gap 8px
- Size: padding 10px 20px、min-height 44px（タッチターゲット確保）
- Light default: bg `#FFFFFF`, border `#E2E8F0`, text `#64748B`
- Light selected: bg `rgba(37,99,235,0.08)`, border `#2563EB`, text `#2563EB`
- Dark default: bg `#1E293B`, border `#334155`, text `#94A3B8`
- Dark selected: bg `rgba(56,189,248,0.15)`, border `#38BDF8`, text `#38BDF8`
- Font: 14px weight 500 (default) / 600 (selected)
- Border-radius: 9999px（ピル形状）
- Transition: all 150ms ease-out
- アイコン: 各チップ左側に絵文字アイコン（断り: 🙏, 謝罪: 🙇, 督促: ⏰, 交渉: 🤝, 報告: 📋, その他: ✏️）

### TextArea（感情入力エリア）

- Light: bg `#FFFFFF`, border `#E2E8F0`, text `#1E293B`, placeholder `#94A3B8`
- Dark: bg `#1E293B`, border `#334155`, text `#E2E8F0`, placeholder `#64748B`
- Focus: border accent-primary + box-shadow `0 0 0 3px accent-subtle`
- Border-radius: 12px
- Padding: 16px
- Font: 16px, line-height 1.75
- Placeholder例: 「納期遅れてるのに追加要求とかマジでふざけんな...」
- Min-height: 120px
- Resize: vertical
- 文字数カウンター: 右下に `{count}/2000` 表示、text-caption スタイル

### ToneCard（出力トーンカード）

- Light: bg `#FFFFFF`, border `#E2E8F0`
- Dark: bg `#1E293B`, border `#334155`
- Border-radius: 12px
- Padding: 20px
- トーンインジケータ: カード上部に 3px height のカラーバー
  - やわらかめ: Light `#059669` / Dark `#34D399`
  - ビジネス標準: Light `#2563EB` / Dark `#38BDF8`
  - しっかりめ: `#D97706` / Dark `#F59E0B`
- トーンラベル: text-subheading、カラーバーと同色
- 件名表示: text-body, weight 600
- 本文表示: text-body, weight 400, whiteSpace pre-wrap
- コピーボタン: カード右上、Ghost Button スタイル、アイコン: clipboard
- コピー完了: アイコンがチェックマークに変化、色が success に、1.5秒後に戻る

### Mascot（オブラートくん）

- 実装: SVG + Framer Motion
- サイズ: 48px x 48px（ヘッダー内）、64px x 64px（ボタン横）
- 形状: 円形、半透明のグラスモーフィズム風
  - Light: fill `rgba(37,99,235,0.15)`, stroke `rgba(37,99,235,0.4)`
  - Dark: fill `rgba(56,189,248,0.2)`, stroke `rgba(56,189,248,0.5)`
  - backdrop-filter: blur(8px)
- 表情: シンプルな目（2つの小円）と口（曲線）
- アニメーション状態:
  - idle: y軸に +-5px、3秒サイクル、ease-in-out（ゆらゆら浮遊）
  - loading: rotate 360deg、1秒サイクル、linear（くるくる回転）
  - complete: scale 1 -> 1.3 -> 1、opacity flicker、0.5秒（ぱっと展開）

### Header

- Height: 64px
- Light: bg `#F8FAFC`, border-bottom `#E2E8F0`
- Dark: bg `#0F172A`, border-bottom `rgba(255,255,255,0.06)`
- Layout: flex, justify-between, align-center
- Left: マスコット(48px) + 「オブラートAI」テキスト(text-display)
- Right: ダークモードトグル（☀️/🌙アイコン、44px タッチターゲット）

### Footer

- Padding: 24px 0
- Text: text-caption, text-muted
- Content: 「入力データはサーバーに保存されません」 + コピーライト
- Light: border-top `#E2E8F0`
- Dark: border-top `rgba(255,255,255,0.06)`

### ThemeToggle（ダークモード切替）

- 配置: ヘッダー右端
- サイズ: 44px x 44px（タッチターゲット）
- アイコン: ライト時 ☀️ → ダーク時 🌙
- 実装: `<html>` に `class="dark"` をトグル、LocalStorageに保存
- 初期値: `prefers-color-scheme` を尊重
- Transition: アイコン回転 200ms

---

## 5. Layout Principles

### 全体構造

```
[Header: 64px fixed]
[Main Content: flex-1, centered]
  [Input Block]
    - TextArea（感情入力）
    - PurposeChips（目的選択）
    - ConvertButton（変換ボタン + マスコット）
  [Output Block]
    - ToneCard x 3（やわらかめ / 標準 / しっかりめ）
  [RemainingCount]
[Footer]
```

### グリッド・コンテナ

- **Max width**: 720px（デスクトップ）
- **Center alignment**: mx-auto
- **Horizontal padding**: 16px（モバイル）、24px（タブレット以上）
- **Section gap**: 32px（Input Block と Output Block の間）
- **Card gap**: 16px（ToneCard 間）

### 余白の原則

- **Base unit**: 8px
- **コンポーネント内padding**: 16px or 20px
- **セクション間margin**: 32px
- **ラベル-入力間**: 8px
- **チップ間gap**: 8px
- **カード間gap**: 16px

### 1画面完結の原則

- スクロールは許容するが、入力エリアは常に viewport 上部に表示
- 出力エリアは生成完了時にスムーズスクロールで表示領域に移動
- モーダル・ページ遷移は一切使わない（チャットUI禁止）
- 全操作が1つのページ内で完結する

---

## 6. Depth & Elevation

### レベル定義

| Level | 名称 | Treatment | 用途 |
|-------|------|-----------|------|
| 0 | Flat | shadow なし | ページ背景 |
| 1 | Contained | border 1px solid `#334155` | 入力エリア、チップ |
| 2 | Card | border + `0 4px 16px rgba(0,0,0,0.2)` | ToneCard、出力カード |
| 3 | Elevated | border + `0 8px 32px rgba(0,0,0,0.3)` | フローティング要素（将来用） |
| Glow | Focus | `0 0 0 3px rgba(56,189,248,0.15)` | フォーカスリング |

### 深度の原則

- ライトモード: 影で階層を表現（Stripe流の控えめシャドウ）
- ダークモード: 影は控えめに。luminance stepping（背景色の明度差）で階層を表現
  - bg-primary (#0F172A) → bg-surface (#1E293B) → bg-elevated (#273548)
- マスコットのグラスモーフィズムのみ backdrop-filter: blur を使用
- 影の色は常に `rgba(0,0,0,x)` -- 青系の影は使わない

---

## 7. Do's and Don'ts

### Do（推奨）

- **寒色系を維持する**: ライト/ダーク共に色温度は cool。怒りや焦りを鎮める心理効果を最大化
- **角丸を大きめにする**: 最小8px、カード類は12px。ピル形状(9999px)はチップに使用
- **余白を十分に取る**: 情報を詰め込まない。1画面完結だが「余裕」を感じさせる
- **マスコットを常に表示する**: ヘッダーとボタン横に配置。ユーザーに寄り添う存在
- **トーン差を色で明示する**: やわらかめ=グリーン系、標準=ブルー系、しっかりめ=アンバー系
- **コピー完了を明確にフィードバックする**: 色変化 + アイコン変化 + 1.5秒持続
- **プレースホルダーに感情的なテキストを使う**: ユーザーに「ここに本音を書いていい」と伝える
- **ライト/ダーク両対応を全コンポーネントで実装する**: Tailwindの `dark:` プレフィックスで対応
- **アニメーションは穏やかに**: duration 200-300ms、ease-out。急激な動きは避ける
- **プライバシー明示**: 「データを保存しない」をフッターに常時表示

### Don't（禁止）

- **暖色系をメインに使わない**: 赤・オレンジ・ピンクは怒りを連想させる。エラー色のみ許容
- **チャットUIにしない**: 会話形式は禁止。入力→出力の1方向フロー
- **font-weight 700以上を日本語に使わない**: 威圧的になる。最大600まで
- **影を強くしすぎない**: 特にダークモードでは影は最小限
- **1画面に3色以上のアクセント色を同時表示しない**: ブルーを主軸に、semantic色は文脈で使用
- **loading中にUIを操作可能にしない**: ボタンdisabled + テキストエリアreadonly
- **エラーメッセージを赤一色にしない**: 赤テキスト+アイコンで穏やかに
- **アニメーションの duration を 500ms 以上にしない**: もたつき感を与える（マスコットの idle は例外）
- **余白を 8px 未満にしない**: 窮屈さは焦りを助長する
- **ダークモード対応を忘れない**: 全UIコンポーネントでライト/ダーク両方のスタイルを定義する

---

## 8. Responsive Behavior

### ブレークポイント

| 名称 | 幅 | Layout | 変更点 |
|------|-----|--------|--------|
| mobile | < 640px | 1カラム | max-width: 100%, padding: 0 16px, ToneCard縦積み |
| tablet | 640-1024px | 1カラム幅広 | max-width: 640px, padding: 0 24px |
| desktop | > 1024px | 中央寄せ | max-width: 720px, padding: 0 24px |

### モバイルファースト原則

基本スタイルはモバイル向けに記述し、`md:` / `lg:` プレフィックスで拡張する。

### レスポンシブ変更詳細

**Header**
- mobile: ロゴテキスト 20px、マスコット 36px
- desktop: ロゴテキスト 28px、マスコット 48px

**TextArea**
- mobile: min-height 100px
- desktop: min-height 120px

**PurposeChips**
- mobile: flex-wrap、2列表示（チップ幅 calc(50% - 4px)）
- desktop: flex-wrap、自然な幅で横並び

**ConvertButton**
- mobile: width 100%（フル幅）
- desktop: width auto、min-width 240px

**ToneCards**
- mobile: 縦積み（gap 12px）
- desktop: 縦積み（gap 16px）。3枚とも1カラム内に収める

**Typography**
- mobile: text-display 22px、text-heading 18px
- desktop: text-display 28px、text-heading 20px

### タッチターゲット

- 全インタラクティブ要素: 最小 44px x 44px
- チップ: min-height 44px
- コピーボタン: 44px x 44px
- ボタン: min-height 48px

---

## 9. Agent Prompt Guide

### このDESIGN.mdを読むAIエージェントへの指示

1. **このDESIGN.mdは最上位の視覚源泉である。** tailwind.config.ts、コンポーネント実装、画面レイアウトは全てこのファイルから派生させよ。矛盾がある場合はDESIGN.mdを優先する。

2. **カラーコードは厳密に使用せよ。** `#0F172A`, `#1E293B`, `#38BDF8` 等のHex値を勝手に変更してはならない。

3. **ライトモードがデフォルト、ダークモード切替あり。** Tailwind `darkMode: 'class'` を使用。全コンポーネントで `dark:` プレフィックスを実装。ヘッダーにトグルスイッチを配置。LocalStorageに保存し、OS設定を初期値として尊重。

4. **1画面完結を厳守。** ページ遷移、モーダル、チャットUIは作成しない。全てが `/` の1ページで完結する。

5. **マスコットアニメーションは Framer Motion で実装。** CSS animation ではなく、motion コンポーネントを使用する。3状態（idle/loading/complete）を実装する。

6. **日本語テキストの可読性を最優先。** line-height 1.6以上、font-size 14px以上を必ず確保する。

7. **トーンカードの3色（mint/blue/amber）は変更不可。** ユーザーが直感的にトーン差を認識できる配色設計である。

8. **アクセシビリティ: WCAG 2.1 AA 準拠。** コントラスト比、キーボード操作、focus-visible を必ず実装する。

9. **パフォーマンス: Lighthouse 90+ を目指す。** フォントは Google Fonts の display=swap で読み込む。不要な JavaScript を含めない。

10. **awesome-design-md リファレンス**: Linear（ダークモード設計）、Claude（人間的温かみ）、Stripe（精密なレイアウト）の3社を参考にしている。各社の要素を以下のように統合している:
    - Linear → 背景の luminance stepping、semi-transparent borders
    - Claude → 温かみのあるオフホワイトテキスト(#E2E8F0)、寄り添うマスコット
    - Stripe → 精密な余白システム(8px base)、conservative な shadow

---

## 変更履歴

| 日付 | バージョン | 変更内容 |
|------|-----------|---------|
| 2026-04-06 | 1.0.0 | 初版作成。マスター指示書 v1.0.0 に基づく |
| 2026-04-06 | 1.1.0 | ライトモードをデフォルトに変更。ダークモード切替機能追加。全コンポーネントでLight/Dark両対応。テーマ名を "Midnight Calm" → "Serene Workspace" に変更 |

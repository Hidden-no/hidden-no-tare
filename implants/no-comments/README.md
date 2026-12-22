# コメントを禁止する

JavaScript・TypeScript・CSS・HTML のコメントを、ESLint（flat config、v9 か v10）で落とす。パッケージ名は `eslint-plugin-no-comments`。`implants` は、プロジェクトへ Git 依存で入れて使う部品である。

## 止めるもの

`//` と `/* */`。JSDoc も `TODO` も同じである。[CSS と HTML](#css-と-html) では `/* */` と `<!-- -->`。

エラー文は、禁止で終わらせない。直し方を返す。

```text
コメントは禁止です。回避策を説明したくなったら、まず症状を再現して根本原因を直してください。
```

## なぜか

エージェントは、直しきれないとき、`setTimeout` などの回避策を入れてコメントで正当化する。そのコメントとコードが残ると、次のエージェントはリポジトリの流儀だと読んで真似する。

SpaceXAI の Grok Bot チームは、コメントの約99%を lint で禁止している。出典は Lauren Tan の講演「All Code Is Slop (Except Mine)」（https://www.youtube.com/watch?v=O_zcc6Xl12g）。

これは [ハーネス原則の第4条](../../principles/harness.md#4-文章で縛る前に速いフィードバックと仕組みで縛る)「文章で縛る前に速いフィードバックと仕組みで縛る」である。コメントを書くな、と文章で足す前に、lint が落とす。

## 導入

devDependency として入れる。

```sh
pnpm add -D "github:RyoyaFukasawa/hidden-no-tare#path:/implants/no-comments"
```

コミットやブランチを指定するときは、`#` のあとに ref を置き、`&path:/implants/no-comments` を続ける。原本を直したあとは、`pnpm update eslint-plugin-no-comments` で届く。

`eslint.config.js` でプラグインとして読む。`import` を使うので、パッケージが CommonJS のときはファイル名を `eslint.config.mjs` にする。

```js
import noComments from "eslint-plugin-no-comments";

export default [noComments.configs.recommended];
```

`recommended` は、ルールに加えて `noInlineConfig: true` を付ける。これが無いと、ファイルに `/* eslint-disable */` と書くだけで、このルールごと止まる。付けると、ほかのルールの `eslint-disable` も効かなくなる。ルールを外したいファイルがあれば、`eslint.config.js` の `files` で外す。

既にあるコメントは `eslint --fix` で消える。ツールへの指示に見えるもの（`webpackChunkName:`、`prettier-ignore`、`/*! */`、`<!--[if mso]>` など）と、消すと意味が変わりうるものは消さずに、エラーだけを出す。消したあとは差分を確かめる。

このディレクトリでの確認は `npm test`。

### CSS と HTML

ESLint の言語プラグイン [`@eslint/css`](https://github.com/eslint/css) と [`@html-eslint/eslint-plugin`](https://html-eslint.org/) を、使う分だけ入れて足す。

```js
import css from "@eslint/css";
import html from "@html-eslint/eslint-plugin";
import noComments from "eslint-plugin-no-comments";

export default [
  noComments.configs.recommended,
  { files: ["**/*.css"], plugins: { css }, language: "css/css" },
  { files: ["**/*.html"], plugins: { html }, language: "html/html" },
];
```

JavaScript だけのルール（`@eslint/js` の `recommended` など）を同じ設定に並べるときは、`files` で JavaScript に絞る。HTML の中の `<style>` と `<script>` のコメントは見ない。

## 許可リスト

通すのは、ツールへの指示だけである。

- `@ts-` で始まるもの（`@ts-expect-error`、`@ts-ignore` など）
- `#__PURE__`

ファイル先頭の shebang（`#!`）は許可リストには入れない。ESLint はこれをコメント配列に入れ、種類を `Shebang` にする。ルールはその種類をエラーにしない。

`eslint-disable` は通さない。`noInlineConfig` で効かなくなり、残るのは説明だけだからである。

足すときは `allow` に、正規表現の配列を渡す。既定の許可は残る。照合先はコメント本文で、`//` と `/* */` を除き、前後の空白を除いたものである。

```js
rules: {
  "no-comments/no-comments": ["error", { allow: ["^prettier-ignore$"] }],
}
```

`// prettier-ignore` を足す例である。ツールが読まないと壊れるものだけ足す。

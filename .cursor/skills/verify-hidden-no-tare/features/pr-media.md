# pr-media

`npx skills add` で `pr-media` を入れると、サンプルにスキルが置かれる。`record.cjs` は、Playwright の操作をカーソル付きの GIF にする。`publish.sh` は、画像を足すコミットと消すコミットを push し、画像のあるコミットへのリンクを出す。

## Sub-features

- `install-skill` は、README の `npx skills add` で `pr-media` を入れる。
- `record` は、離れた2つの場面を1本の GIF にし、終わるとカーソルとロケーターを元に戻す。
- `publish` は、作業中の変更に触らずに画像を載せ、リンクを出す。
- `refuse` は、main、無いファイル、既にある `.github/pr-media` のとき、push せずに失敗する。

## How to get to it (user POV)

- プロジェクトで `npx skills add RyoyaFukasawa/hidden-no-tare --skill pr-media` を実行する。
- `implants/pr-media/pr-media.md` の1行を、利用側の `AGENTS.md` に貼る。
- Playwright のスクリプトで `record.cjs` の `recorder` を使い、PR のブランチで `publish.sh` に題とファイルを渡す。

## Driving it with shell

Preconditions:

- doctor が終了コード 0 である。
- Playwright の Chromium が入っている。無ければ `pnpm exec playwright install chromium` で入れる。

- **スキルを入れる。** 導入元が readme のときは `npx --yes skills add RyoyaFukasawa/hidden-no-tare --skill pr-media -a cursor -y` である。checkout のときは、ソースをリポジトリのパスに替える。終了コードは 0 である。
- **Playwright を入れる。** `pnpm add -D playwright` を実行する。終了コードは 0 である。
- **録画して載せる。** `NODE_PATH="$PWD/node_modules" <hidden-no-tare>/implants/pr-media/check.sh .agents/skills/pr-media` を実行する。終了コードは 0 で、`ng` の行が無い。
- **Proof.** 導入と `check.sh` の command、stdout、stderr、exit を残す。

## Gotchas

- `check.sh` の push 先は、使い捨ての bare リポジトリである。GitHub の画面での表示は証明しない。
- `check.sh` は GIF のコマ数までしか見ない。カーソルの見た目を変えたら、`KEEP=1` を付けて実行し、出た `work` のフォルダの `flow.gif` を目で見る。

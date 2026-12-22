# pr-media

`npx skills add` で `pr-media` を入れると、サンプルにスキルが置かれる。`publish.sh` は、画像を足すコミットと消すコミットを push し、本文に貼る画像の行と、リンクの行を出す。撮影は利用側の道具でするので、録画の手順は文章だけを配る。

## Sub-features

- `install-skill` は、README の `npx skills add` で `pr-media` を入れる。
- `publish` は、作業中の変更に触らずに画像を載せ、本文に貼る行を出す。
- `refuse` は、main、無いファイル、既にある `.github/pr-media` のとき、push せずに失敗する。

## How to get to it (user POV)

- プロジェクトで `npx skills add RyoyaFukasawa/hidden-no-tare --skill pr-media` を実行する。
- `implants/pr-media/pr-media.md` の1行を、利用側の `AGENTS.md` に貼る。
- PR のブランチで `publish.sh` に題とファイルを渡す。

## Driving it with shell

Preconditions:

- doctor が終了コード 0 である。

- **スキルを入れる。** 導入元が readme のときは `npx --yes skills add RyoyaFukasawa/hidden-no-tare --skill pr-media -a cursor -y` である。checkout のときは、ソースをリポジトリのパスに替える。終了コードは 0 である。
- **載せる。** `<hidden-no-tare>/implants/pr-media/check.sh .agents/skills/pr-media` を実行する。終了コードは 0 で、`ng` の行が無い。
- **Proof.** 導入と `check.sh` の command、stdout、stderr、exit を残す。

## Gotchas

- `gh` の `--attach` で動画を貼る道は、この検証では動かない。本物の PR と `gh` のログインが要る。
- `check.sh` の push 先は、使い捨ての bare リポジトリである。GitHub の画面での表示は証明しない。
- `create-recorder.md` と `cursor.js` は、この検証では動かない。変えたら、画面のあるサンプルで録画し、GIF のコマを目で見る。

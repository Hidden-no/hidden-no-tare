# PR に画面を載せる

画面を変えた PR に、変更後の画像と、カーソル付きの操作の動画を、本文に直接貼らせる。手順とスクリプトは `pr-media` スキルに置き、プロジェクトには `AGENTS.md` の1行だけを置く。

## 導入

スキルとして入れる。

```sh
npx skills add <user>/hidden-no-tare --skill pr-media
```

`<user>` は、[ESLint 版の導入](../no-comments/README.md#導入) にある `github:` のユーザーと同じである。全プロジェクトで使うなら `-g` を付ける。原本を直したあとは、`npx skills update` で届く。

[`pr-media.md`](pr-media.md) の1行を、利用側の `AGENTS.md` に貼る。リポジトリは github.com にあり、`origin` がそれを指していること。

スキルの本体は [`skills/pr-media/SKILL.md`](skills/pr-media/SKILL.md)。中身は2つに分かれる。

- **撮る**: 操作と撮影は、利用側のリポジトリにある道具でする。録画の手段が無ければ、[`create-recorder.md`](skills/pr-media/references/create-recorder.md) に従って、エージェントがそのリポジトリに合うものを作る。web の画面に描くカーソルは [`cursor.js`](skills/pr-media/references/cursor.js) にある。
- **貼る**: `gh` の `--attach`（2.99 以上）が使えれば、動画のまま本文に貼る。使えなければ、[`publish.sh`](skills/pr-media/publish.sh) で PR のブランチに GIF を一度置き、本文に画像として貼る。それも書き換えられるときは、リンクだけを置く。

## なぜか

画面の変更は、差分を読んでも分からない。リンク1つで見られれば、手元で動かさなくてよい。

リポジトリに置いた mp4 は、本文でも md の中でも再生できない。本文で再生できるのは、GitHub に添付した動画だけである。`--attach` は `gh` のログインの権限で添付するので、クラウドの環境では使えないことがある。だから GIF の道も残す。

GIF は、置いたコミットの SHA を指すので、次のコミットで消しても、マージしてブランチを消しても開ける。squash でマージすれば、main の履歴に画像は残らない。merge commit や rebase でマージすると残る。

静止画をつないだ動画では、どこを押したかが分からない。だからカーソルを描いて録画する。

録画の道具は配らない。画面を動かす方法はプロジェクトごとに違い、web でないものもある。決めた道具を持ち込むと、もうある検証の手順と二重になる。リポジトリを調べて合うものを作る進め方は、[pstack](../../guides/pstack.md) の `create-verification-skill` にならった。

## 確認

このディレクトリで `./check.sh`。`publish.sh` を、使い捨てのリポジトリで動かす。引数にスキルのフォルダを渡すと、入れたあとのスキルを見る。要るのは `git` だけである。

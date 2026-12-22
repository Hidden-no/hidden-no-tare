# PR に画面を載せる

画面を変えた PR に、変更後の画像と、カーソル付きの操作の GIF を載せさせる。手順とスクリプトは `pr-media` スキルに置き、プロジェクトには `AGENTS.md` の1行だけを置く。

## 導入

スキルとして入れる。

```sh
npx skills add <user>/hidden-no-tare --skill pr-media
```

`<user>` は、[ESLint 版の導入](../no-comments/README.md#導入) にある `github:` のユーザーと同じである。全プロジェクトで使うなら `-g` を付ける。原本を直したあとは、`npx skills update` で届く。

[`pr-media.md`](pr-media.md) の1行を、利用側の `AGENTS.md` に貼る。リポジトリは github.com にあり、`origin` がそれを指していること。

スキルの本体は [`skills/pr-media/SKILL.md`](skills/pr-media/SKILL.md)。中身は2つに分かれる。

- **撮る**: 操作と撮影は、利用側のリポジトリにある道具でする。録画の手段が無ければ、[`create-recorder.md`](skills/pr-media/references/create-recorder.md) に従って、エージェントがそのリポジトリに合うものを作る。web の画面に描くカーソルは [`cursor.js`](skills/pr-media/references/cursor.js) にある。
- **載せる**: [`publish.sh`](skills/pr-media/publish.sh) が、画像を足すコミットと消すコミットを PR のブランチに push し、画像を並べたページへのリンクを出す。

## なぜか

画面の変更は、差分を読んでも分からない。リンク1つで見られれば、手元で動かさなくてよい。

本文に直接貼らずにページへリンクするのは、クラウドの Claude が書いた PR の本文では、画像の記法が無効にされるためである。

画像を置いたコミットの SHA にリンクするので、次のコミットで消しても、マージしてブランチを消しても開ける。squash でマージすれば、main の履歴に画像は残らない。merge commit や rebase でマージすると残る。

GIF を静止画の連続で作ると、どこを押したかが分からない。だからカーソルを描いて録画する。mp4 は、リポジトリの md の中で再生できない。

録画の道具は配らない。画面を動かす方法はプロジェクトごとに違い、web でないものもある。決めた道具を持ち込むと、もうある検証の手順と二重になる。リポジトリを調べて合うものを作る進め方は、[pstack](../../guides/pstack.md) の `create-verification-skill` にならった。

## 確認

このディレクトリで `./check.sh`。`publish.sh` を、使い捨てのリポジトリで動かす。引数にスキルのフォルダを渡すと、入れたあとのスキルを見る。要るのは `git` だけである。

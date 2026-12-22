---
name: pr-media
description: 画面の見た目か操作が変わる PR に、変更後の画面を載せるときに使う。画像やカーソル付きの操作の GIF を用意し、PR の本文に置くリンクを作る。
---

# PR に画面を載せる

見た目の変更は画像、操作の流れの変更は GIF にする。直した画面は、変更前と変更後の両方を載せる。PR の最新のコードで撮る。

写すのは、テスト用のデータの画面だけにする。載せた画像は git の履歴に残り、公開リポジトリでは誰でも開ける。本番のデータ、個人情報、秘密の値が写ったものは載せない。

## 操作を録画する

このフォルダの `record.cjs` に Playwright の `page` を渡す。カーソルの動き、クリックした場所の赤い丸、`press` で押したキーが写る。`page.screencast` のある Playwright（1.63 で確認）と `ffmpeg` が要る。

```js
const { recorder } = require('<このスキルのフォルダ>/record.cjs');

const rec = recorder(page, '/tmp/flow.gif');
await rec.start();
await page.getByRole('button', { name: '保存' }).click();
await rec.stop();
await rec.finish();
```

- `start()` と `stop()` を繰り返すと、離れた場面が1本につながる。ログインや準備の操作は外に出す。
- カーソルが動くのは、`page.getByRole(…)` などのロケーターで操作したとき。`page.mouse`、`page.keyboard`、`page.click(…)` では動かない。
- 静止画は、録画していないときに `page.screenshot` で撮る。
- 載せる前に GIF のコマを見て、操作が写っていることを確かめる。

## 載せる

変更をコミットしたあと、PR のブランチで、このフォルダの `publish.sh` を実行する。

```sh
<このスキルのフォルダ>/publish.sh "保存の画面" /tmp/flow.gif="保存するまで" /tmp/after.png="保存したあと"
```

画像を並べた `.github/pr-media/README.md` を足すコミットと、それを消すコミットを作り、push して、リンクを1行出す。作業ツリーと、ステージした変更には触らない。`.gitignore` に画像があっても載る。

出たリンクを PR の本文に `[変更後の画面](<リンク>)` と書く。画像の記法（`![…](…)`）で本文に貼らない。クラウドの Claude が書いた本文では無効にされる。

画面をまた変えたとき、rebase や force push をしたときは、もう一度実行してリンクを替える。

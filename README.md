# [Ignite UI for Angular 11.1 新機能] igx-drop-down-item に igxPrefix、igxSuffix、igx-divider を埋め込む

IgxDropDown のアイテムを、アイコン、コード、区切り線で装飾するサンプルです。
`igx-drop-down-item` に `igxPrefix`、`igxSuffix`、`igx-divider` を置くと、アイテムの前後と下側に要素を表示できます。

詳しい解説は、KB 記事「[[Ignite UI for Angular 11.1 新機能] igx-drop-down-item に igxPrefix、igxSuffix、igx-divider を埋め込む](https://kb.jp.infragistics.com/?p=5461)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-drop-down-item` の中に、`igxPrefix` を付けた `igx-icon`、`igxSuffix` を付けた `span`、`igx-divider` を置いています。
- [src/app/home/home.ts](src/app/home/home.ts): ヘッダー行、選択済み、無効のアイテムを含む国の一覧を `signal` で保持しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。

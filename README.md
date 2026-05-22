## 開発環境（npm, nodeのバージョン）

package.jsonのvoltaの項目を参照。

## インストール

プロジェクトの依存関係をインストールするには、以下のコマンドを実行してください。

```bash
pnpm run i
```

## 開発用コマンド一覧

| コマンド         | 説明                         |
| ---------------- | ---------------------------- |
| `dev`            | 開発サーバーを起動           |
| `build`          | ビルド                       |
| `preview`        | アプリをビルドしてプレビュー |
| `serve`          | `http://localhost:3000`起動  |
| `lint:eslint`    | ESLintでコードを自動修正     |
| `lint:stylelint` | StylelintでSCSSを自動修正    |
| `format`         | Prettierでコードを整形       |

## ディレクトリ構成

[Bulletproof React](https://github.com/alan2207/bulletproof-react/tree/master/apps/nextjs-app) を参考にしたディレクトリ構造です。

```
├── src
│   ├── app
│   │   └── **/page.tsx  # 各ページ
│   ├── components       # 共通コンポーネント
│   ├── features
│   │   └── **/components.tsx  # 機能やページ単位のコンポーネント
│   │   └── **/constants.tsx  # 機能やページ単位の定数
│   │   └── **/types.tsx  # 機能やページ単位の型
│   │   └── **/store.tsx  # 機能やページ単位のStore管理
│   ├── constants        # 定数
│   ├── types            # 型
│   ├── store            # Store管理
│   ├── styles           # globalスタイル
│   ├── utils            # ユーティリティ
│   ├── svg              # コンポーネントとして利用するsvg
│   └── api              # API関連
└── public               # 静的ファイル
```

## 状態管理ライブラリ

このプロジェクトでは、状態管理に以下のライブラリを使用しています。

- **[Zustand](https://github.com/pmndrs/zustand)**

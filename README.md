# 植物レンズ（plant-lens）

カメラの照準（画面中央の枠）に合わせた植物を、端末内のAIでリアルタイム識別するWebアプリ。
外部API・APIキー不要。写真は端末外に送信しない。

## 仕組み
- Google AIY「plants_V1」TFLiteモデル（2,102種）をブラウザ内で実行
- TensorFlow.js + tfjs-tflite（WASM）で推論。約150〜200ms/判定
- 画面中央の正方形を224×224に切り出して分類 → 学名を表示。「調べる」で日本語Wikipedia検索

## ローカルで動かす
```
node server.mjs        # http://localhost:8971 を開く
```
カメラは https か localhost でしか使えない（ブラウザの制約）。

## スマホで使う／公開
GitHub Pages（https）に置けばスマホのカメラで動く。
`index.html` `labelmap.csv` `plants_v1.tflite` `wasm/` をそのまま配置するだけ。

## ファイル
- `index.html` … アプリ本体（1ファイル）
- `plants_v1.tflite` … 識別モデル（約5MB）
- `labelmap.csv` … id→学名の対応表（2,102種）
- `wasm/` … tfjs-tflite ランタイム（alpha.9・ローカル同梱）
- `server.mjs` … ローカル確認用の静的サーバ

## 制約・精度
- 「照準1つずつ」方式（画面内の全植物一斉表示ではない）
- 花・葉のアップの方が当たりやすい。遠景・複数混在は苦手
- 表示は学名。日本語名は「調べる」リンクで確認

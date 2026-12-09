# CLAUDE.md

## 工作規則
- 開始任何任務前先讀 CLAUDE.md
- 小修改不整檔重寫
- 對話只回報摘要
- 使用繁體中文（台灣）

## Git 規則
- 每個功能或階段開一個分支
- 完成後自己 push、開 PR、merge，並刪除本機與遠端的功能分支，最後只留 main
- 若電腦沒有 gh CLI（或未登入），停下來問我

## 專案資訊
- 抽獎程式：Vite + React + TypeScript，純前端，部署到 GitHub Pages
- 規劃功能：名單輸入（數字範圍／文字名單）、賓果開號、一次抽多名、轉盤、扭蛋、戳戳樂
- 抽籤亂數一律用 `crypto.getRandomValues`，並避免取模偏差
- 不使用 localStorage 或任何持久化儲存，重新整理即重置
- 風格：可愛風，水果用 Emoji＋CSS，貓咪用簡單的原創 SVG；不使用任何既有版權角色
- repo 是公開的，不可把真實姓名名單寫進程式或提交

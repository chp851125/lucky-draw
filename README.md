# 可愛抽獎 lucky-draw

可愛風的純前端抽獎程式（Vite + React + TypeScript），部署於 GitHub Pages：<https://chp851125.github.io/lucky-draw/>

## 功能
- 名單輸入：數字範圍或文字名單（自動去除空白與重複），內容存在瀏覽器 localStorage
- 抽獎方式：賓果開號、一次抽多名、轉盤、扭蛋、戳戳樂
- 亂數一律使用 `crypto.getRandomValues`，並以拒絕取樣避免取模偏差

## 開發
```
npm install
npm run dev
npm run build
```

名單只存在使用者本機瀏覽器，請勿把真實姓名名單提交到此公開 repo。

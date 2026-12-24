# Denys makes

Сторінка https://denysmakes.github.io – усе, що робить Денис: ігри українською, застосунки, проєкти й чужі ідеї. Англійська – `/`, українська – `/uk/`.

- `src/content.mjs` – усі тексти, посилання й переліки знімків двома мовами.
- `src/page.mjs`, `src/style.css`, `src/app.js` – розмітка, вигляд і рух, без бібліотек.
- `media/` – справжні знімки робіт, `art/` – намальовані предмети, `fonts/` – Wix Madefor Display (OFL).
- `brand.mjs` – аватар, значки, картки посилань (`brand/`) і банер YouTube (`channels/`).
- `demos/` – готові зразки робіт, кожен зі своєю адресою: `demos/panel` – https://denysmakes.github.io/panel/ (збирається в stepovyk/lvgl-panel).
- `docs/` – зібрана сторінка, її показує GitHub Pages з гілки `main`.

```
node build.mjs
PLAYWRIGHT=/opt/npm-tools/node_modules/ CHROME=/usr/bin/google-chrome node brand.mjs
```

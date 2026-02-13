# Valentine's Day — Will you be my valentine?

A simple Next.js page: one question, Yes / No buttons. The **No** button teleports somewhere else on the page each time you click it; **Yes** reveals a “Youuuhouuuu” message.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding your GIFs

1. Put your GIF files in the **`public`** folder (e.g. `public/hearts.gif`, `public/celebration.gif`).
2. In `app/page.tsx`, add `<img>` tags inside the placeholder divs:
   - **Top:** `<img src="/hearts.gif" alt="" className="gif-img" />` in the `gif-top` div.
   - **After “Yes”:** same in the `gif-success` div (e.g. `src="/celebration.gif"`).
   - **Bottom:** optional in the `gif-bottom` div.

Paths are from the root of the site, so `/yourfile.gif` means `public/yourfile.gif`.

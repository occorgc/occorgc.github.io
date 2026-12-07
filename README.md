# occoR — Spazio Personale

Sito personale statico, leggero, gratuito e portabile su qualsiasi host (GitHub Pages, Cloudflare Pages, Netlify, Vercel o server proprio).

## Avvio locale

```bash
npm install
npm run dev
```

Il server di sviluppo si avvia su `http://localhost:3000`.

## Build statica (per qualsiasi host)

```bash
npm run build
```

La cartella `dist/` contiene il sito completo con percorsi relativi e routing hash (`#/foto`, `#/progetti/...`), pronto da caricare ovunque senza configurazioni server.

## Come personalizzare e aggiungere contenuti

Tutto è raccolto in `src/content/`:

1. **Profilo, mini-CV, link e nuove sezioni** → `src/content/site.ts`
   - Per aggiungere una nuova pagina al menu (es. `CV`, `Video`, `Note`), aggiungi un solo oggetto a `SECTIONS` scegliendo un `template` (`writing`, `gallery`, `projects` oppure `blocks` per una pagina libera).
2. **Testi e frasi** → `src/content/writings.ts`
   - Usa `kind: 'frase'` per citazioni/pensieri brevi o `kind: 'testo'` per appunti lunghi (puoi usare `$LaTeX$` in linea e `$$...$$` a blocco).
3. **Foto e album** → `src/content/photos.ts`
   - Aggiungi le tue foto in `src/assets/images/` (o `public/photos/`) e registrala negli album di `photos.ts`.
4. **Progetti componibili (Testo, LaTeX, PDF, Immagini, Video, Link)** → `src/content/projects.ts`
   - Salva eventuali PDF in `public/docs/` e collegali con `url: './docs/tuo-file.pdf'`.
   - Aggiungi blocchi `text`, `latex`, `pdf`, `image`, `gallery`, `video` o `links` nell'ordine che preferisci.

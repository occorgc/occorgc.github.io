# occoR — Spazio Personale

Sito personale statico, leggero, gratuito e portabile su qualsiasi host (GitHub Pages, Cloudflare Pages, Netlify, Vercel o server proprio).

## Pubblicare su `occorgc.github.io` (una sola volta)

1. Fai il push di questi file nel repository `occorgc.github.io` (dal pulsante GitHub in AI Studio oppure tramite `git push`).
2. Su GitHub apri **Settings → Pages → Build and deployment → Source** e seleziona **GitHub Actions**.
3. Da quel momento, ogni volta che modifichi un file direttamente da GitHub e fai **Commit changes**, il workflow `.github/workflows/deploy.yml` compila e aggiorna automaticamente `https://occorgc.github.io/` in circa 1 minuto.

## Come modificare tutto direttamente da GitHub (senza installare nulla)

Apri i file nella cartella `src/content/`, clicca l'icona della matita (**Edit this file**) e salva con **Commit changes**:

- **Profilo, saluto, mini-CV, link e nuove sezioni** → `src/content/site.ts`
  - Per aggiungere una nuova sezione al menu superiore aggiungi un oggetto dentro `SECTIONS` scegliendo il `template` (`writing`, `gallery`, `projects` oppure `blocks`).
- **Aggiungere testi, frasi o LaTeX** → `src/content/writings.ts`
  - `kind: 'frase'` per frasi brevi/citazioni; `kind: 'testo'` per appunti più lunghi.
  - Per il LaTeX scrivi `$formula$` dentro il testo oppure `'$$formula$$'` come paragrafo centrato (ricorda di raddoppiare gli slash nei testi TypeScript, es. `\\frac{1}{2}`).
- **Aggiungere foto** →
  1. Vai nella cartella `public/photos/`, clicca **Add file → Upload files** e carica la foto (es. `tramonto.jpg`).
  2. Apri `src/content/photos.ts` e aggiungi una voce con `src: './photos/tramonto.jpg'`.
- **Aggiungere progetti (Testo, LaTeX, PDF, Immagini, Video, Link)** →
  1. Se hai un PDF, caricalo in `public/docs/` (es. `tesi.pdf`).
  2. Apri `src/content/projects.ts` e aggiungi un progetto combinando i blocchi `text`, `latex`, `pdf` (`url: './docs/tesi.pdf'`), `image`, `gallery`, `video` e `links`.

## Cambiare host in futuro

Esegui `npm run build` (oppure collega il repo a Cloudflare Pages / Netlify / Vercel indicando `npm run build` come comando e `dist` come cartella di output). Tutto funziona senza modifiche.

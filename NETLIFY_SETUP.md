# Netlify Deployment Guide

## Predpoklady

1. **GitHub repozitár musí existovať**
   - Vytvor repozitár na GitHub: https://github.com/new
   - Názov: `dubec`
   - Môžeš ho nechať prázdny (bez README)

2. **Pushni kód na GitHub:**
```bash
git remote add origin git@github.com:koloserum1/dubec.git
git push -u origin main
```

## Netlify Setup

### Krok 1: Vytvor Netlify účet
- Choď na https://app.netlify.com
- Prihlás sa cez GitHub

### Krok 2: Nový site z Git
1. Klikni na **"Add new site"** → **"Import an existing project"**
2. Vyber **GitHub** a autorizuj Netlify
3. Vyber repozitár `koloserum1/dubec`

### Krok 3: Build nastavenia
```
Build command: npm run build
Publish directory: dist/public
```

### Krok 4: Environment Variables
V **Site settings** → **Environment variables** pridaj:
- `GEMINI_API_KEY` = tvoj Gemini API kľúč
- `FILE_SEARCH_STORE_NAME` = názov File Search store
- `NODE_ENV` = `production`
- `PORT` = `8888` (alebo iný port, ktorý Netlify podporuje)

### Krok 5: Netlify Functions (pre backend)
Netlify podporuje serverless functions, ale náš Express server potrebuje Node.js runtime.

**Možnosti:**

#### Možnosť A: Netlify Functions (odporúčané)
1. Vytvor `netlify/functions/api.ts` alebo použij existujúci backend
2. Netlify automaticky spracuje `/api/*` routes ako functions

#### Možnosť B: Netlify + Express Adapter
Použi `@netlify/node` adapter pre Express server.

### Krok 6: Deploy
1. Klikni **"Deploy site"**
2. Počkaj na build
3. Tvoja aplikácia bude dostupná na `https://dubec.netlify.app` (alebo vlastný názov)

## Dôležité poznámky

⚠️ **Netlify má limit 10GB pre File Search store** - uisti sa, že tvoj PDF nie je príliš veľký.

⚠️ **Serverless functions majú timeout** - pre dlhé AI odpovede môžeš potrebovať zvýšiť timeout v `netlify.toml`:

```toml
[functions]
  node_bundler = "esbuild"
  
[[functions]]
  path = "/api/*"
  timeout = 30
```

## Troubleshooting

- **Build fails**: Skontroluj build logy v Netlify dashboard
- **API errors**: Over, že environment variables sú správne nastavené
- **404 errors**: Skontroluj, či `dist/public` obsahuje správne súbory


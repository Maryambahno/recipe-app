# Recipe Finder

Detta är en enkel React-applikation byggd med Vite. Appen visar recept från DummyJSON Recipes API. Användaren kan söka recept, öppna en detaljsida, spara favoriter och använda ett kontaktformulär.

## Tekniker

- Vite + React
- JavaScript
- React Router
- Zustand
- Zustand persist med localStorage
- Vanlig CSS
- Fetch API

## Funktioner

- Startsida med recept från API
- Sökfunktion
- Detaljsida med URL-parameter `/recipes/:id`
- Favoriter som sparas även efter refresh
- Kontaktformulär med controlled components
- Loading state och error state
- Error Boundary som skyddar appen om en sida kraschar
- Bättre tillgänglighet med labels på formulärfält

## Så kör du projektet

1. Installera dependencies:

```bash
npm install
```

2. Starta projektet:

```bash
npm run dev
```

3. Öppna länken som visas i terminalen, till exempel:

```bash
http://localhost:5173
```

## Vad som förbättrades efter feedback

- Favoriter sparas nu i localStorage med Zustand persist.
- Appen har en Error Boundary.
- Fetch-logik ligger i en egen hook: `useFetch`.
- Formulär och sökfält har riktiga labels.
- RecipeCard använder en enklare `handleToggleFavorite`-funktion.
- Ingredienser och instruktioner har bättre keys.
- Favorites-sidan har en egen tom-lista-text.

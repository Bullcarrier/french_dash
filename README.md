# Grammaire Française – Pratique Quotidienne

A mobile-friendly French grammar practice dashboard, designed for a 10-minute daily session. Works offline, can be hosted free on GitHub Pages.

## Features

- **4 exercise types**: verb conjugation fill-in, multiple-choice grammar (B2 rules), sentence completion in context, flashcard sets
- **7 tenses**: Présent, Imparfait, Passé Composé, Futur Simple, Conditionnel, Subjonctif, Impératif
- **47 verbs** pre-loaded (all irregulars + group models); upgrade to 6,358 verbs with one command
- **B2 grammar rules** covering: Imparfait vs Passé Composé, Subjonctif triggers, Conditionnel hypotheses, Accord du participe passé, Pronoms relatifs, Expressions idiomatiques
- **Daily streak & timer** – 10-minute goal with a progress ring
- **Statistics** – weekly calendar, score chart, accuracy by tense, weak-spot highlighting
- **Dark mode**, accent-ignore option, difficulty levels
- **Offline** – works from the bus via "Add to Home Screen" (PWA)

## Quick Start (no install needed)

1. Open `index.html` in any modern browser (Chrome, Safari, Firefox, Edge).
2. That's it. All data is local; nothing is sent to any server.

## Upgrade to Full 6,358-Verb Dataset

The pre-loaded data covers 47 essential verbs. To practice with the full Académie française corpus:

```bash
# Requires Python 3.8+ and the requests library
pip install requests
python scripts/prepare_data.py
```

Then reload `index.html`. The script:
- Downloads `verbs.min.json` from [ShingZhanho/verbe-conjugaison-academie-francaise](https://github.com/ShingZhanho/verbe-conjugaison-academie-francaise)
- Converts it to the app's format
- Writes a new `js/data.js` (backs up the original as `js/data_curated_backup.js`)

The downloaded file is cached at `scripts/verbs_cache.min.json` — delete it to force a re-download.

## Deploy to GitHub Pages (free mobile access)

1. Create a new GitHub repository (public or private with GitHub Pro)
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
   git push -u origin main
   ```
3. Go to **Settings → Pages → Source: main branch / root**
4. Your app will be live at `https://YOUR_USER.github.io/YOUR_REPO/`
5. On your phone, open that URL in Safari/Chrome and tap **"Add to Home Screen"** for an app-like icon

> Note: `js/data.js` is the only large file. If you ran `prepare_data.py`, the full dataset will be ~3–4 MB. GitHub Pages handles this fine.

## Project Structure

```
french-practice/
├── index.html              Main app (home, exercise, stats, settings)
├── sw.js                   Service worker for offline support
├── css/
│   └── style.css           Mobile-first stylesheet (tricolore theme)
├── js/
│   ├── data.js             Verb conjugation + grammar exercise database
│   └── app.js              Application logic
└── scripts/
    └── prepare_data.py     Downloads & converts the full Académie française dataset
```

## Data Sources

| Source | License | Content |
|--------|---------|---------|
| [ShingZhanho/verbe-conjugaison-academie-francaise](https://github.com/ShingZhanho/verbe-conjugaison-academie-francaise) | Open | 6,358 French verb conjugations from the Académie française 9th edition dictionary |
| Hand-curated B2 grammar exercises | — | Imparfait/PC, subjonctif, conditionnel, accord, pronoms relatifs, idioms |

## Customisation

- **Change daily goal**: Settings → Objectif quotidien (5–30 min)
- **Focus on specific verbs**: Home → Focus chips (Irréguliers, 1er groupe, Avec être, Modaux…)
- **Focus on specific tense**: Home → tense chips
- **Difficulty**: Settings → Facile / Intermédiaire / Avancé (controls which tenses appear)

## Tips for B2 Refresh

The app is pre-configured for a B2-level re-activiation routine:

1. **Week 1–2**: Start with "Choix Multiple" (grammar rules) + "Présent & Imparfait" filter
2. **Week 3–4**: Add "Passé Composé" + "Phrase à compléter" for context
3. **Week 5+**: Enable "Subjonctif" + "Conditionnel", use "Conjugaison" fill-in daily
4. **Ongoing**: Check the Stats screen weekly for weak spots, use "Cartes Mémoire" for rules

Consistency beats intensity — 10 minutes every day is far more effective than 2 hours once a week.

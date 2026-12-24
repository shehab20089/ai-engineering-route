# Shehab's road to AI engineering

My own route from full-stack to AI engineering: six stages, each ending in something I build in TypeScript.

**Live site:** https://shehab20089.github.io/ai-engineering-route/

- Every course lists which lessons to take and which to skip, checked against [Claude Academy](https://academy.claude.com/courses) in December 2026
- The site picks the next step, plans the week from the hours I have, and estimates the finish date
- Search, filters, notes, repo links and "done when" checklists
- Courses I've already covered are left off, and can be added back
- English and Arabic (right to left), light and dark
- Progress stays in the browser, with a backup file to move it between devices

The map follows the way tenth-century geographers of the Balkhi school drew theirs: circles for towns, plain lines for roads. Distance along the road is study time, and the destination is the Round City of Baghdad.

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Zustand, Zod, react-i18next, Vitest.

```
src/
├── components/, hooks/, localization/, styles/   # shared
└── features/route/
    ├── data/          # stages.ts and leftOff.ts: all the content, in both languages
    ├── components/    # map, next step, list, side panel
    ├── hooks/         # useRoute, useRouteFilters, useBackup
    ├── stores/        # saved progress, with undo
    ├── utils/         # planning and map geometry
    └── validations/   # backup file format
```

## Commands

```bash
npm install
npm start       # dev server
npm test        # unit tests
npm run lint
npm run build   # type-check and build into dist/
```

Pushing to `main` lints, tests, builds and publishes the site to GitHub Pages through the `gh-pages` branch.

To change the route, edit `src/features/route/data/stages.ts`. The tests check that ids are unique, every stage ends in a build, and both languages have the same text keys.

# Archivos y estado de Git

Rama: main. No se ejecutó staging, commit, push ni deploy.

## git status --short

```text
 M .env.example
 M .github/workflows/deploy.yml
 M .gitignore
 M package.json
 M pnpm-lock.yaml
 M src/env.d.ts
 M src/layouts/app-layout.astro
 M src/layouts/base-layout.astro
 M src/lib/api/client.ts
 M src/lib/env.ts
 M src/pages/index.astro
 M src/styles/global.css
 M tsconfig.json
?? docs/
?? scripts/
?? src/assets/
?? src/components/shared/data-bar.tsx
?? src/components/shared/delivery-status.tsx
?? src/components/shared/empty-state.tsx
?? src/components/shared/metric.tsx
?? src/components/shared/mobile-menu.tsx
?? src/components/shared/page-heading.tsx
?? src/components/shared/place-filters.tsx
?? src/components/shared/portal-button.tsx
?? src/components/shared/portal-link.astro
?? src/components/shared/portal-select.tsx
?? src/components/shared/site-footer.astro
?? src/components/shared/site-header.astro
?? src/components/shared/stress-preview.tsx
?? src/components/shared/update-date.tsx
?? src/components/ui/accordion.tsx
?? src/components/ui/checkbox.tsx
?? src/components/ui/select.tsx
?? src/components/ui/sheet.tsx
?? src/components/ui/tabs.tsx
?? src/features/alerts/
?? src/features/catalogs/
?? src/features/home/
?? src/features/impact/
?? src/features/my-support/
?? src/features/transparency/
?? src/lib/format.ts
?? src/lib/portal/
?? src/pages/alertas/
?? src/pages/impacto.astro
?? src/pages/transparencia.astro
?? src/pages/veridia-checks.astro
```

## git diff --stat

```text
 .env.example                  |   3 +
 .github/workflows/deploy.yml  |   1 +
 .gitignore                    |   4 ++
 package.json                  |   1 +
 pnpm-lock.yaml                |   8 +++
 src/env.d.ts                  |   2 +-
 src/layouts/app-layout.astro  |  27 +++----
 src/layouts/base-layout.astro |  26 +++----
 src/lib/api/client.ts         |   7 +-
 src/lib/env.ts                |  15 +---
 src/pages/index.astro         |  19 ++++-
 src/styles/global.css         | 160 ++++++++++--------------------------------
 tsconfig.json                 |   2 +-
 13 files changed, 104 insertions(+), 171 deletions(-)
```

El diff --stat solo incluye archivos ya versionados. Los nuevos se enumeran debajo.

## Archivos nuevos

- docs/veridia-changes.md
- docs/veridia-implementation.md
- scripts/review-accessibility.js
- scripts/review-interactions.js
- scripts/review-portal.js
- src/assets/veridia/colombia.svg
- src/assets/veridia/hero-desktop.png
- src/assets/veridia/hero-mobile.png
- src/assets/veridia/logo.svg
- src/assets/veridia/territory-map.svg
- src/components/shared/data-bar.tsx
- src/components/shared/delivery-status.tsx
- src/components/shared/empty-state.tsx
- src/components/shared/metric.tsx
- src/components/shared/mobile-menu.tsx
- src/components/shared/page-heading.tsx
- src/components/shared/place-filters.tsx
- src/components/shared/portal-button.tsx
- src/components/shared/portal-link.astro
- src/components/shared/portal-select.tsx
- src/components/shared/site-footer.astro
- src/components/shared/site-header.astro
- src/components/shared/stress-preview.tsx
- src/components/shared/update-date.tsx
- src/components/ui/accordion.tsx
- src/components/ui/checkbox.tsx
- src/components/ui/select.tsx
- src/components/ui/sheet.tsx
- src/components/ui/tabs.tsx
- src/features/alerts/api/queries.ts
- src/features/alerts/api/server.ts
- src/features/alerts/components/alert-detail.astro
- src/features/alerts/components/alert-legend.tsx
- src/features/alerts/components/alerts-results.tsx
- src/features/alerts/components/alerts-search.tsx
- src/features/alerts/schemas.ts
- src/features/catalogs/api/queries.ts
- src/features/catalogs/index.ts
- src/features/catalogs/schemas.ts
- src/features/home/api/queries.ts
- src/features/home/components/home-faq.astro
- src/features/home/components/home-hero.astro
- src/features/home/components/home-statistics.tsx
- src/features/home/components/home-territory.tsx
- src/features/home/components/mobile-faq.tsx
- src/features/home/faq.ts
- src/features/home/schemas.ts
- src/features/impact/api/queries.ts
- src/features/impact/components/impact-indicators.tsx
- src/features/impact/schemas.ts
- src/features/my-support/api/queries.ts
- src/features/my-support/components/support-form.tsx
- src/features/my-support/schemas.ts
- src/features/transparency/api/queries.ts
- src/features/transparency/components/consultation-summary.tsx
- src/features/transparency/components/overview-panel.tsx
- src/features/transparency/components/transparency-explorer.tsx
- src/features/transparency/schemas.ts
- src/lib/format.ts
- src/lib/portal/fixtures.ts
- src/lib/portal/navigation.ts
- src/lib/portal/query.ts
- src/lib/portal/schemas.ts
- src/lib/portal/stress-fixtures.ts
- src/lib/portal/styles.ts
- src/pages/alertas/[reference].astro
- src/pages/alertas/index.astro
- src/pages/impacto.astro
- src/pages/transparencia.astro
- src/pages/veridia-checks.astro

## Archivos modificados

- .env.example
- .github/workflows/deploy.yml
- .gitignore
- package.json
- pnpm-lock.yaml
- src/env.d.ts
- src/layouts/app-layout.astro
- src/layouts/base-layout.astro
- src/lib/api/client.ts
- src/lib/env.ts
- src/pages/index.astro
- src/styles/global.css
- tsconfig.json

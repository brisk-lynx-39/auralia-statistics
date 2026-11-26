# Auralia Statistics

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/brisk-lynx-39/best-national-statistics-site/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/brisk-lynx-39/best-national-statistics-site/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A national statistics site for the fictional country of Auralia — population,
economy, regions, health, education and environment — built as plain static
files under `app/` that run entirely offline in a browser, on desktop and on
a phone. No network requests, no build step, no framework: hand-rolled SVG
charts, hash-routed pages, and one internally consistent illustrative dataset
in `app/data.js`.

## The site

- **Home** — six headline figures, the population trend, the shape of the economy, latest releases, and a way into every topic.
- **Population** — age pyramid, ten-year trend, births/deaths/migration, and where people live.
- **Economy** — GDP, prices and jobs, sectors, and trade in goods.
- **Regions** — a sortable table of all eight regions, a page for each, and a side-by-side comparison.
- **Health, Education, Environment** — life expectancy and causes of death, schooling and attainment, emissions and energy.
- **Find a figure** — every headline indicator, searchable and filterable by topic.
- **About & methods** — where the figures come from, revision policy, and how to quote them.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library.

## About the figures

Auralia is a fictional country and the figures are an illustrative dataset,
compiled to be internally consistent: the eight regions sum to the national
population, their GDP adds up to national GDP, and the 2025 population change
equals births minus deaths plus net migration. They are not the official
statistics of any real country.

## License

MIT — see [LICENSE](LICENSE).

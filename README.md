Spain had a record 97 million foreign tourists in 2025, 16% more than before the pandemic. The British are still the biggest group, 19 million, but their share slipped from almost one in four in 2016 to one in five in 2025, while visitors from the United States more than doubled. This dataset gives foreign tourists arriving in Spain every month since October 2015, by the country they live in, from Spain's national statistics office (INE).

## What stands out

- **Three records in a row.** Arrivals fell to 19 million in 2020, then set records of 85 million in 2023, 94 million in 2024 and 97 million in 2025 (the pre-pandemic peak was 84 million in 2019). In January to October 2026 there were 90 million (provisional), 5% more than in the same months of 2025.
- **The British come most, but with a smaller share than in 2016.** UK residents (by where they live, not nationality) made 19 million visits in 2025, up only 6% on 2019. Their share of all tourists fell from 23.5% in 2016 to 19.6% in 2024, and was 19.7% in 2025.
- **Americans more than doubled.** Tourists from the United States went from 2.0 million in 2016 to 4.5 million in 2025.
- **France and Germany come next.** Tourists from France (12.8 million) and Germany (12.1 million) follow the UK; their shares slipped from 15% each in 2016 to 13% and 12%.

## Data

- `data/monthly.csv`: one row per month and country of residence: tourists and INE's change from the same month a year earlier.
- `data/annual.csv`: the same summed by calendar year, for complete years (2016 onwards), with each country's share.

Countries are those INE reports separately: Germany, Belgium, France, Ireland, Italy, the Netherlands, the Nordic countries, Portugal, the United Kingdom, Switzerland, the United States, and the groups Rest of Europe, Rest of the Americas and Rest of the world. Russia is listed separately until February 2022; after that it is part of Rest of Europe, which also took in Turkey from January 2022. `All countries` is the total: don't add it to the other rows.

## Method

Frontur counts tourists, meaning non-residents who stay at least one night, by country of residence (not nationality), combining border counts with surveys at airports, roads, ports and railways. A person who visits twice counts twice. Monthly figures for the countries add up to the total, give or take rounding, except in a few pandemic months (mid-2020 and April 2021) when INE withheld some groups: those months are missing, not zero, and the group has no annual row for that year. Figures for 2026 are provisional.

## Source and licence

INE (Instituto Nacional de Estadística), [Movimientos Turísticos en Fronteras (Frontur)](https://www.ine.es/dyngs/INEbase/operacion.htm?c=Estadistica_C&cid=1254736176996&idp=1254735576863), table 10822, "Número de turistas según país de residencia", from INE's JSON API (`https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/10822`), retrieved 12 December 2026 (data to October 2026).

Licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). INE's [legal notice](https://www.ine.es/dyngs/AYU/index.htm?cid=125): "La licencia de uso general a aplicar a la información estadística de este sitio web, salvo que se indique lo contrario, es la Creative Commons Reconocimiento 4.0 (CC BY 4.0)" (the general licence for statistical information on this website, unless stated otherwise, is CC BY 4.0), and the source must be cited. Credit: Fuente: INE, www.ine.es.

## Upkeep

Living, updated monthly. INE publishes each month's figures about five weeks later; a GitHub Action (`.github/workflows/update.yml`) checks every week, rebuilds the CSVs with `scripts/build.mjs` when there is new data, checks them against the published version and commits them. INE's raw response is kept in `archive/`.

# Proposal

## Why

Google Search Console shows almost zero Turkish search visibility for core Antalya queries (both Russian expat searches like `мастер на час Анталия` / `ремонт квартир под ключ Коньяалты` and Turkish searches like `Antalya tadilat` / `su tesisatçısı`), because current titles, headings, and service blocks use generic brochure phrasing (`Срочная помощь по дому`, `Внутренние работы`, `Изготовление и установка`), list single-word work items (`Сантехника`, `Ремонт кровли`), omit key Antalya neighborhoods (`Лиман`, `Сарысу`, `Гюрсу`, `Кунду`, `Белек`, `Кемер`) and spelling variants (`Коньяалты` vs `Коньялты`, `Дёшемеалты` / `Дошмеалты`), and lack dedicated homepage/catalog blocks linking real buyer tasks and scenarios directly to service sections.

## What Changes

- Expand high-intent Antalya search keywords across all SEO titles, meta descriptions (`<=160` chars), page intros, headings, and work-item tags across all 24 locales (`messages/*.json`), fixing `Коньяалты` spelling and adding natural Russian/Turkish/English local search variants while keeping factual claims strictly aligned with verified services and warranty terms (`up to 24 months`).
- Add a reusable **Popular Tasks & Trade Directory** block on the homepage (`/`) and services catalog (`/services`) mapping concrete buyer queries (`мастер на час / муж на час`, `сантехник`, `электрик`, `удаление плесени`, `ремонт ванной и плитка`, `покраска стен и ламинат`, `кухни и шкафы на заказ`, `остекление балконов и москитные сетки`, `ремонт кровли и фасада`, `устранение запахов`) directly to `/services/$category#work-N` sections.
- Add an **Antalya Renovation Scenarios** block and a **Homepage FAQ** accordion (backed by `FAQPage` JSON-LD on `/`) covering common expat and homeowner situations in Antalya (pre-move-in/rental refresh, humidity/rain/mold/boiler maintenance, developer apartment finishing) and verified company terms.
- Expand visible neighborhood coverage on `/` (`ServiceArea`) and in `antalyaAreas` JSON-LD ([src/lib/seo-structured.ts](src/lib/seo-structured.ts)) to include `Liman`, `Sarısu`, `Gürsu`, `Altınkum`, `Uncalı`, `Şirinyalı`, and `Güzeloba` alongside `Konyaaltı`, `Hurma`, `Lara`, `Muratpaşa`, `Kepez`, `Döşemealtı`, `Kundu`, `Belek`, and `Kemer`.
- Expand single-pill work item lists in [src/config/service-work-groups.ts](src/config/service-work-groups.ts) (`interior`, `exterior`, `fabrication`, `handyman`, `odor-removal`) into concrete, scannable task pills grounded strictly in existing service categories and verified reviews.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `company-website`: Add homepage popular-task links, Antalya scenario guidance, homepage FAQ accordion, expanded district coverage, and expanded verified work-item lists across existing service pages and message catalogs.
- `site-seo`: Expand Antalya-targeted commercial keywords and district names in `areaServed`, page metadata (`<=160` char descriptions), and add `FAQPage` JSON-LD on the homepage while keeping all 24 locale catalogs synchronized.

## Impact

- Message catalogs: `messages/ru.json` and all 23 other `messages/*.json` files.
- Routes & components: `src/routes/index.tsx`, `src/routes/services.tsx`, `src/components/PopularTasks.tsx` (new shared component), `src/config/service-work-groups.ts`, `src/index.css`.
- SEO & structured data: `src/lib/seo-structured.ts`.
- Verification scripts & build: `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, `vp check`, `vp test`, `openspec validate`, `vpr build`.

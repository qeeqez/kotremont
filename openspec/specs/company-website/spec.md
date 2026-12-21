# company-website Specification

## Purpose

Help Russian-speaking customers in Antalya understand which renovation and construction services the business provides, read original reviews, and get in touch.

## Requirements

### Requirement: Dedicated company pages

The website SHALL provide dedicated Russian-language pages for the homepage, services, company information, reviews, and contacts, with a consistent responsive navigation and visual identity appropriate to a renovation company. The primary contact action SHALL be distinguishable from links that navigate between pages or sections.

#### Scenario: A visitor explores the site

- **WHEN** a visitor uses the header or footer on a desktop or phone
- **THEN** each of the five pages is accessible and contains substantive content for its purpose
- **AND** primary contact actions and secondary links follow consistent visual treatments across the homepage and inner pages

#### Scenario: A visitor lands on the homepage

- **WHEN** a visitor views the homepage on a desktop or phone
- **THEN** the lead section describes the service and location and offers direct contact and a link to the service catalog
- **AND** the hero shows an illustration of a finished space and the separate Instagram link identifies where to see actual work
- **AND** links to the three repair types follow the introduction

### Requirement: Browse the original service catalog

The website SHALL present all five service categories and their full work lists from the supplied original page, with a direct link to each category and a way to contact the company from it.

#### Scenario: A visitor opens a category

- **WHEN** a visitor follows a service category link or opens its address directly
- **THEN** the page describes the category, lists its original services, and offers a way to discuss the work
- **AND** the catalog covers interior works, exterior works, fabrication and installation, removal of odors and allergens, and urgent help at home

### Requirement: Source company claims from original content

The website SHALL use the supplied original page for business facts and original review assets. It SHALL omit unsupported portfolio entries, project statuses, testimonial text, ratings, team size, delivery or contract promises. Any mention of warranty duration SHALL use the original qualification of up to 24 months on completed work. Illustrations SHALL NOT be presented as company projects.

#### Scenario: A visitor checks the company's services and reputation

- **WHEN** a visitor reads the homepage, company page or reviews page
- **THEN** the site presents the original repair types, property types, Antalya service area, Russian-speaking tradespeople, on-site estimate, wholesale material prices, cash and non-cash payment information, and warranty on completed work of up to 24 months
- **AND** the reviews page exposes all six original screenshots for viewing at full size
- **AND** the homepage links to the company’s Instagram account for photos and videos of actual work

### Requirement: Provide original contact channels

The website SHALL provide working links to the original phone number, WhatsApp account, and Telegram account.

#### Scenario: A visitor wants to request an estimate

- **WHEN** a visitor opens the contact page
- **THEN** they can call +90 (531) 4577870 or open the company's original WhatsApp or Telegram conversation
- **AND** they can see what information is useful to share about their job

#### Scenario: A visitor contacts the company from the header

- **WHEN** a visitor views the shared header at a desktop or phone width
- **THEN** the original phone number is prominently visible as a call link
- **AND** the accessible WhatsApp and Telegram links are grouped beside it

### Requirement: Enlarge a review within the gallery

The reviews page SHALL let visitors enlarge each original review screenshot in an accessible dialog on the same page. The dialog SHALL offer a visible close control and support dismissal with Escape.

#### Scenario: A visitor reads a review

- **WHEN** a visitor selects a review thumbnail with a pointer or keyboard
- **THEN** the gallery visibly enlarges the selected original screenshot in a dialog while keeping the current page address and tab
- **AND** closing the dialog returns focus to the selected thumbnail

### Requirement: Publish reviews in multiple formats

The reviews page SHALL support genuine customer reviews as text, a screenshot, or text accompanied by a screenshot. Text SHALL be readable inline as page content. Screenshots SHALL use the existing in-page viewer.

#### Scenario: A visitor reads reviews in different formats

- **WHEN** the gallery includes text-only, image-only, and combined reviews
- **THEN** the text-only entry displays its text without an image control
- **AND** the image-only entry displays its screenshot and an enlarge control
- **AND** the combined entry displays both its text and an enlargable screenshot

#### Scenario: A visitor browses the six original reviews

- **WHEN** a visitor opens the reviews page at a desktop or phone width
- **THEN** each original review presents a verified excerpt as selectable text in its card, alongside a compact control for opening the corresponding original screenshot
- **AND** the card layout accommodates the viewport without horizontal scrolling

### Requirement: Explain service scope and help visitors prepare an inquiry

Each service category SHALL group its original work list under meaningful headings and explain typical tasks, the information useful for an estimate, and category-specific questions without adding unsupported claims.

#### Scenario: A visitor evaluates a service before contacting the company

- **WHEN** a visitor opens any of the five service detail pages
- **THEN** they can read substantive explanations, scan the original works, open contextual answers, and see what to prepare before contacting the company
- **AND** the page describes concrete examples of requests for that service in visible Russian-language text
- **AND** illustrations accompany service descriptions without being presented as company projects

#### Scenario: A visitor browses the work groups

- **WHEN** a visitor reads the work list on any service detail page
- **THEN** every work group shows an illustration beside or above its own text and list of services
- **AND** the image depicts a relevant finished result or a setting specific to the work

#### Scenario: A visitor scans the services catalog

- **WHEN** a visitor compares categories on the homepage or services page
- **THEN** each category displays a relevant illustration of a finished space or outcome alongside its link and description

#### Scenario: A visitor needs help with a household odor

- **WHEN** a visitor opens the odor-removal page
- **THEN** tobacco and pet odors each have a dedicated work group with guidance on what to describe when asking for an estimate

#### Scenario: A visitor browses interior or exterior repairs

- **WHEN** a visitor opens the interior or exterior work page
- **THEN** bathroom plumbing, roof repairs and courtyard paving each have a dedicated illustrated group on the relevant page
- **AND** each group explains what details to provide for an estimate

### Requirement: Guide visitors from choosing a service to sending an inquiry

The catalog, company, and contact pages SHALL help visitors choose a category, understand verified company terms, and prepare an inquiry.

#### Scenario: A visitor wants to discuss their job

- **WHEN** a visitor opens the service catalog, company information, or contact page
- **THEN** they can find information appropriate to that step and navigate to a direct contact method
- **AND** WhatsApp inquiry links on contact and service pages open an editable message without sending it

### Requirement: Help homepage visitors prepare for contact and read original feedback

The homepage SHALL show what a visitor can prepare before discussing an estimate and display verified excerpts drawn from the existing reviews.

#### Scenario: A visitor compares services and decides whether to get in touch

- **WHEN** a visitor explores the homepage
- **THEN** the visitor can see what details and optional photos help describe the job and follow a direct link to contacts
- **AND** featured review excerpts match the existing review data and link to the corresponding entries in the review gallery

### Requirement: Identify the service area and explain repair scope

Key public pages SHALL identify the service area as Antalya, Turkey—including Konyaaltı neighborhoods (Liman, Hurma, Sarısu, Gürsu, Altınkum, Uncalı), Lara, Muratpaşa, Kepez, Döşemealtı, Kundu, Belek, and Kemer—in visible content. The catalog SHALL explain the difference between cosmetic repair, work involving building systems, and a single household job using existing services.

#### Scenario: A visitor verifies where the company works and chooses a service

- **WHEN** a visitor opens the homepage, catalog, company, or contact page
- **THEN** the visible copy identifies Antalya in Turkey and its covered districts as the service area
- **AND** visitors to the catalog can find a relevant service or contact the company to discuss the scope

### Requirement: Keep page typography consistent during initial loading

Public pages SHALL use immediately available typography with readable headings and body copy.

#### Scenario: A visitor opens the site on a slow connection

- **WHEN** the first styled content appears
- **THEN** headings and body text are readable without a subsequent font download changing their appearance or position
- **AND** text remains legible and fits the layout at desktop and phone widths

### Requirement: Make homepage links recognizable and informational copy selectable

Homepage service descriptions and informational copy SHALL support native text selection. The homepage's repair types SHALL be recognizable links to relevant service content.

#### Scenario: A visitor selects information and opens a service

- **WHEN** a visitor drags across a service description or other informational copy
- **THEN** the text can be visibly selected without initiating navigation
- **AND** the visitor can use the labeled service title or repair type link to open its corresponding content

### Requirement: Identify the site when saved to a device

The website SHALL publish a Russian-language web app manifest with a stable root identity and recognizable branded icons, including an icon suitable for platform masking.

#### Scenario: A browser reads the manifest

- **WHEN** a browser loads the manifest linked by the site
- **THEN** it can resolve the root launch URL, declared icon files, and shortcuts to the service catalog and contacts

### Requirement: Localize URLs with prefix-except-default

The site SHALL keep Russian canonical URLs unprefixed and serve future locales under `/{locale}/...` for the same route tree.

#### Scenario: Russian page keeps canonical address

- **WHEN** a visitor or crawler requests `/services/showerrepair` (any existing page)
- **THEN** the Russian version is served at that unprefixed address.

#### Scenario: Future locale gets prefixed address

- **WHEN** a locale is added to the Paraglide project
- **THEN** the same page is also reachable at `/{locale}/...` without duplicating route files.

### Requirement: Resolve locale per request without flicker

The site SHALL resolve the locale server-side from the URL and render `<html lang>` and translated content in the first response.

#### Scenario: Page loads with correct language

- **WHEN** a visitor opens any page
- **THEN** the server-rendered `<html lang>` matches the resolved locale and visible copy does not change after hydration.

### Requirement: Source visible copy from Paraglide messages

All user-facing Russian copy SHALL come from Paraglide message functions backed by `messages/ru.json`, preserving the original wording.

#### Scenario: Copy audit

- **WHEN** the message catalog and components are inspected
- **THEN** no hardcoded Russian sentence remains in routes, components, config display strings, SEO titles/descriptions, aria labels, or alt texts outside `messages/ru.json` (identifiers such as slugs, URLs, and asset paths excluded).

### Requirement: Offer a footer language switcher

The footer SHALL list every configured locale as a real link to the same page in that locale, marking the current locale. The interactive language dialog trigger SHALL expose both the dialog purpose and the currently active language in its accessible name, and its search input container SHALL show a clear focus-within indicator.

#### Scenario: Visitor switches language

- **WHEN** a visitor uses the footer switcher
- **THEN** each locale is a link to the localized URL of the current page and the current locale is marked with `aria-current`

#### Scenario: Screen reader announces the language switcher button

- **WHEN** an assistive technology reads the footer language button
- **THEN** its accessible name includes both the language selection label and the currently active language name

### Requirement: Match header keyboard order to desktop visual order

At desktop viewport widths, the header DOM and keyboard tab order SHALL follow the left-to-right visual sequence of brand link, primary navigation, and contact actions. Landmarks and supplementary panels SHALL carry accessible names where appropriate.

#### Scenario: Keyboard user tabs through the desktop header

- **WHEN** a user tabs through the header at desktop width
- **THEN** focus moves from the brand link to the primary navigation links and then to the phone and messenger contact links

#### Scenario: Assistive technology navigates supplementary panels

- **WHEN** a screen reader inspects the about page proof panel
- **THEN** the `<aside>` element is labeled by its heading via `aria-labelledby`

### Requirement: Inline stylesheet and split client translations per locale

Prerendered HTML pages SHALL inline the compiled site stylesheet in `<head>` to avoid render-blocking stylesheet requests, and the client bundle SHALL load only the active locale's translation module rather than bundling all configured locales together.

#### Scenario: Prerendered page loads without render-blocking CSS

- **WHEN** a browser fetches a prerendered HTML page
- **THEN** the stylesheet is embedded inline in `<head>` with no external `<link rel="stylesheet">` request

#### Scenario: Client hydrates a localized page

- **WHEN** the client application hydrates for a page in a single locale
- **THEN** it fetches only that locale's message chunk and does not embed translations for the other 23 locales in the entry bundle

### Requirement: Cache immutable brand assets and publish client source maps

Static asset headers SHALL apply a 1-year `immutable` cache policy to `/logo.svg` and `/icon.png`, and production client JavaScript bundles SHALL publish hashed `.js.map` source maps.

#### Scenario: Browser or audit tool inspects asset headers and source maps

- **WHEN** static assets are built and served with `public/_headers`
- **THEN** `/logo.svg`, `/icon.png`, and `/assets/*` carry `Cache-Control: public, max-age=31536000, immutable`
- **AND** client JavaScript chunks under `/assets/` include matching `.js.map` source maps

### Requirement: Preload internal navigation routes on user intent

Internal navigation links SHALL preload their destination route chunk and static loader data on user intent (hover, focus, or touch start) while keeping preloaded static route data fresh across repeated intents and subsequent clicks. Cross-locale switcher links in the footer SHALL remain full-document navigations so each locale loads its dedicated client translation bundle.

#### Scenario: Visitor hovers or focuses an internal navigation link

- **WHEN** a visitor hovers, focuses, or touches an internal navigation link in any supported locale
- **THEN** the client router preloads the destination route module and static loader data before navigation occurs
- **AND** repeating the hover or clicking the link within the preload freshness window reuses the preloaded match without re-running static loaders

#### Scenario: Visitor selects a different locale in the footer

- **WHEN** a visitor activates a locale link in the footer language switcher
- **THEN** the browser performs a full-document navigation rather than client-side route preloading or SPA transition

### Requirement: Compact localized navigation

The header SHALL offer language selection on the current page and compact navigation on narrow screens while keeping the phone and messenger links visible.

#### Scenario: Browse on a phone

- **WHEN** the visitor opens the compact menu
- **THEN** all five main destinations are available and the visitor can dismiss the menu with Escape or choose a destination

#### Scenario: Change language from an inner page

- **WHEN** the visitor chooses another language from the header
- **THEN** the equivalent page loads in that language and the footer still offers language selection

### Requirement: Choose a job and prepare a message

The homepage SHALL lead with renovation in Antalya, present the three repair choices before the illustration on phones, and show verified terms and featured reviews before the estimate guide.

#### Scenario: Choose a repair

- **WHEN** the visitor explores any of the three repair choices
- **THEN** they can access relevant service information and open an editable WhatsApp draft identifying the chosen repair without sending it

#### Scenario: Request a general estimate

- **WHEN** the visitor follows the primary homepage WhatsApp action
- **THEN** an editable draft prompts for location and scope

### Requirement: Navigate long service pages

Service pages SHALL offer direct links to their illustrated work groups. On phones, visitors scrolling beyond the main inquiry action on homepage and service detail pages SHALL retain a shortcut to the appropriate WhatsApp draft.

#### Scenario: Inspect a particular job

- **WHEN** a visitor follows a work group shortcut
- **THEN** the matching section is visible and the service inquiry preserves its category

### Requirement: Ink and White brand palette

The website SHALL use white pages, light neutral gray repair choices, navy text and sunflower yellow primary actions. The cat logo SHALL retain its shape and use the same yellow as the primary actions.

#### Scenario: View a localized homepage

- **WHEN** a visitor opens the homepage
- **THEN** the background is white, repair choices use `#F4F5F6`, and headings use `#0F2236`
- **AND** the cat and primary WhatsApp button share `#FFD438` with navy details

#### Scenario: Encounter the brand outside a regular page

- **WHEN** a visitor opens the static error page, saves the site or shares a page
- **THEN** the fallback, installed icons and social previews use the matching cat on neutral surfaces
- **AND** the browser and installed app theme colors are white

### Requirement: Surface popular repair tasks and Antalya renovation scenarios

The homepage and services catalog SHALL present scannable links for common Antalya repair tasks linking directly to the relevant service work groups, and the homepage SHALL describe common Antalya homeowner scenarios linking to their corresponding service categories.

#### Scenario: Visitor looks for a specific trade or task on the homepage or catalog

- **WHEN** a visitor views the homepage or services catalog
- **THEN** they see concrete task links covering handyman ("мастер на час"), plumbing, electrical work, mold removal, tiling and bathroom renovation, wall painting and laminate, custom kitchens and wardrobes, balcony glazing and mosquito nets, roof and facade repair, and odor removal
- **AND** each task link opens the corresponding service page section

#### Scenario: Visitor reads Antalya renovation scenarios on the homepage

- **WHEN** a visitor scrolls the homepage
- **THEN** they see concise scenarios for move-in or rental refresh, humidity and seasonal rain protection, and finishing a developer-delivered apartment without unsupported price or schedule promises
- **AND** each scenario links directly to the most relevant service category page

### Requirement: Provide a homepage buyer FAQ

The homepage SHALL include an expandable buyer FAQ section with concise, standalone 40–70 word answers grounded in verified company terms and practical Antalya operational guidance.

#### Scenario: Visitor opens a homepage FAQ item

- **WHEN** a visitor expands a question in the homepage FAQ accordion
- **THEN** they read a factual, self-contained answer covering estimates, inclusions and exclusions clarified before starting, wholesale and client-supplied materials, purchase coordination, urgent handyman visits, communication languages (Russian, English, Turkish spoken; CIS understood; translator for European languages), Antalya districts, `site yönetimi` coordination, payment methods, and up-to-24-month warranty
- **AND** building management (`site yönetimi`) questions frame confirmation of noisy work hours, elevator/debris rules, facade changes, and balcony glazing (`cam balkon`) honestly as checking complex rules in advance without offering legal advice
- **AND** estimate and warranty questions align with `/about` without fabricating prices, timelines, licenses, ratings, or unverified exclusions

### Requirement: Detail concrete tasks inside each service work group

Each service category page SHALL break broad trades into specific verified work-item tags across interior, exterior, fabrication, handyman, and odor-removal groups.

#### Scenario: Visitor scans plumbing, electrical, mold, or exterior items

- **WHEN** a visitor reads the work-item lists on a service detail page
- **THEN** groups such as plumbing, roof repair, and handyman help list specific verified tasks (such as faucet/toilet/boiler work, leak sealing, mold removal, furniture assembly, and balcony glazing)

### Requirement: Disclose gallery entries progressively on scroll

Once the review collection outgrows a single page, the reviews gallery SHALL initially show the first page of entries and auto-reveal further entries as the visitor scrolls, without buttons or additional copy. The full list SHALL remain server-rendered, and collapsing SHALL apply only as a client-side enhancement.

#### Scenario: A visitor scrolls a large gallery

- **WHEN** the gallery holds more entries than the initial page and the visitor scrolls toward the end of the visible entries
- **THEN** further entries appear automatically without any action or new controls

#### Scenario: A crawler or no-JS visitor reads the gallery

- **WHEN** the reviews page is read without JavaScript
- **THEN** every review entry, anchor, and thumbnail is present and visible

#### Scenario: A visitor follows a deep link to a collapsed review

- **WHEN** a visitor opens `/reviews#review-XX` where the entry sits beyond the initially visible page
- **THEN** the gallery expands to include that entry and the page scrolls to it

### Requirement: Expose service hub links and semantic address in the shared footer

The shared footer SHALL link directly to all five service category pages and wrap the verified street address in a semantic `<address>` element linking to the canonical Google Business Profile URL.

#### Scenario: Visitor or crawler inspects the footer

- **WHEN** a visitor or crawler renders any indexable page
- **THEN** the footer includes descriptive navigation links to `/services/interior`, `/services/exterior`, `/services/fabrication`, `/services/handyman`, and `/services/odor-removal` in the active locale
- **AND** the verified address (`Liman, 8. Sk. 2A, 07130 Konyaaltı/Antalya, Türkiye`) is wrapped in `<address>` and links to the canonical Google Maps business profile

### Requirement: Present a factual repair scope comparison table on the services page

The `/services` page SHALL present a scannable comparison table contrasting cosmetic renovation, major renovation, and single household handyman jobs using only verified scope, utility, materials, estimate, and warranty facts.

#### Scenario: Visitor or answer engine compares repair scopes

- **WHEN** a visitor opens `/services`
- **THEN** they can compare cosmetic renovation, major renovation, and single household jobs in a semantic `<table>` with clear column and row headers
- **AND** the table omits unsupported pricing, duration, or team-size claims

### Requirement: Present communication languages on the company page

The `/about` page SHALL include a dedicated languages and communication section (`#languages`) stating only verified brand-level capabilities: craftsmen speak Russian, English, and Turkish; understand other CIS languages; and use a translator for European languages.

#### Scenario: Visitor checks which languages the craftsmen support

- **WHEN** a visitor opens `/about` or navigates directly to `/about#languages` in any supported locale
- **THEN** the page displays a semantic section with the `#languages` anchor detailing spoken Russian, English, and Turkish, comprehension of other CIS languages, and translator support for European languages
- **AND** all copy comes from the active locale's Paraglide message catalog without hardcoded text

### Requirement: Detail brand-level warranty and work terms on the company page

The `/about` page SHALL include a dedicated warranty and work terms section (`#warranty`) organizing verified facts for the up-to-24-month warranty on completed work—its scope across all five service categories, confirmation during estimate discussion before work starts, wholesale and client-supplied materials handling, advance agreement of cash and cashless payment options, and Antalya Province on-site visit coverage—alongside navigation links to `/contact` and `/services`.

#### Scenario: Visitor reviews warranty scope and terms before contacting the company

- **WHEN** a visitor opens `/about` or navigates directly to `/about#warranty` in any supported locale
- **THEN** the page displays a semantic section with the `#warranty` anchor stating the up-to-24-month qualification, the five covered service categories, confirmation when discussing the estimate before work starts, materials purchasing and client-supplied materials handling, cash and cashless payment options agreed in advance, and Antalya Province visit coverage
- **AND** the section omits unsupported legal clauses, prices, schedules, response times, ratings, team size, or opening hours
- **AND** the section provides direct links to `/contact` and `/services` in the active locale

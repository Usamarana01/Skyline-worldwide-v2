# Skyline Worldwide Transportation | Project memory

Source review on 21 December 2026. **55 page routes** (15 top-level pages including home and 40 subpages) and **one POST endpoint**. This inventory describes the working tree. Deployment and live integrations have not been verified.

[Page index](#page-index) · [Shared UI](#shared-ui) · [Reservations](#reservations) · [Development](#development) · [Open items](#open-items)

## Purpose and navigation

Skyline markets chauffeured transportation across Washington DC, Maryland and Virginia. Visitors can compare vehicles, explore service areas and request a custom quote online or call dispatch for confirmation. The site describes 24/7 service since 2000.

- [lib/site.ts](lib/site.ts) holds `BUSINESS`, `PRIMARY_NAV` and the image URL helper. The listed contact details are (866) 787-3318, (202) 964-2112, contact@skylineworldwidetrans.com and 7406 Alban Station Ct, Springfield, VA 22150.
- The [UI checklist](CHAUFFEUR-CHECKLIST.md) tracks each route. The main menu runs from Services to Fleet, Airports, Locations, Corporate, Events and About. The logo links home. Get a Quote has its own button. Mobile navigation includes client access.
- [PageMenu](components/page-menu.tsx) lists all 40 subpages. /events is the event overview. /weddings shares /events/weddings content and canonical metadata. /services/weddings is the service detail. The deepest paths have two URL segments. See the [interactive review](skyline-review.html) for all page copy, cards, galleries, FAQs and destinations.
- The [page plan](SKYLINE-PAGE-PLAN.md) and Skyline Website Proposal ([PDF](Skyline%20Website%20Proposal.pdf), [slides](Skyline%20Website%20Proposal.pptx)) are planning references. Many unchecked tasks in the plan already have implementations. Use the source links below for current behavior.

## Page index

Each URL links to its Next.js App Router entry file. All routes use explicit folders. The section lists below follow the order in the source.

### Top-level pages

| URL | View or data key | Main content |
| --- | --- | --- |
| [`/`](app/page.tsx) | SkylineHomepage | Capitol fleet hero with a link to /quote, experience, how it works, conditional approved group reviews, quote prompt, fleet, services and custom footer |
| [`/services`](app/services/page.tsx) | SkylinePage · services | Corporate travel, airport transfers, events and roadshows, groups and charter |
| [`/fleet`](app/fleet/page.tsx) | FleetPageView | Category selector, vehicle showcase, standards FAQ, related links and booking |
| [`/airports`](app/airports/page.tsx) | AirportsPageView | Airport directory, FAQs and booking |
| [`/locations`](app/locations/page.tsx) | SkylinePage · locations | DC, Arlington and Alexandria, Northern Virginia business centers and Maryland cities |
| [`/corporate`](app/corporate/page.tsx) | SkylinePage · corporate | Accounts, roadshows, government delegations and meetings |
| [`/about`](app/about/page.tsx) | SkylinePage · about | Company history, dispatch and wider network |
| [`/weddings`](app/weddings/page.tsx) | DetailPage | Shortcut to /events/weddings |
| [`/events`](app/events/page.tsx) | SkylinePage · events | Weddings, galas, conferences and private events |
| [`/contact`](app/contact/page.tsx) | SkylinePage · contact | Dispatch, quotes, corporate accounts and portal access |
| [`/client-login`](app/client-login/page.tsx) | SkylinePage · client-login | Profiles, upcoming trips, billing and access instructions. Informational only |
| [`/quote`](app/quote/page.tsx) | QuotePage | Custom quotes, group itineraries and dispatch contact |
| [`/book`](app/book/page.tsx) | QuotePage | Legacy link with the same form and canonical /quote |
| [`/privacy`](app/privacy/page.tsx) | PrivacyPage | Privacy policy and handling of customer data |
| [`/terms`](app/terms/page.tsx) | TermsPage | Service terms and conditions |

### Services subpages (7)

| URL | Feature sections | FAQs |
| --- | --- | ---: |
| [`/services/airport-transfers`](app/services/airport-transfers/page.tsx) | Live flight tracking · Meet-and-greet · Luggage assistance · Curbside coordination · Custom quotes · Departures, on your clock | 4 |
| [`/services/corporate-transportation`](app/services/corporate-transportation/page.tsx) | Traveler preferences · Priority dispatch · Corporate account billing · Visiting delegations · Recurring routes · Confidentiality by default | 4 |
| [`/services/events-roadshows`](app/services/events-roadshows/page.tsx) | Multi-stop itineraries · One shared itinerary · Venue access · One point of contact · Built to flex · Beyond Washington | 4 |
| [`/services/group-transportation`](app/services/group-transportation/page.tsx) | 14-passenger vans · Shuttles & motor coaches · Capacity, matched · Luggage and gear · One dispatch team · Continuous loops & transfers | 4 |
| [`/services/hourly-charter`](app/services/hourly-charter/page.tsx) | Your day, your way · How the minimum works · Meetings across town · Shopping, shoots and errands · How dispatch works · Full-day itineraries | 5 |
| [`/services/point-to-point`](app/services/point-to-point/page.tsx) | One-way or return · The right vehicle · Local road knowledge · A fare you can trust · A simple reservation · Beyond the region | 5 |
| [`/services/weddings`](app/services/weddings/page.tsx) | The couple’s journey · The wedding party · Guest shuttles · After-party movement · One plan for the day · Grace for the unexpected | 4 |

### Fleet subpages (6)

| URL | Feature sections | FAQs |
| --- | --- | ---: |
| [`/fleet/executive-sedan`](app/fleet/executive-sedan/page.tsx) | Built for the solo executive · A cabin that works · Presentation that reads right · Airport transfers, handled · Who it suits · How to request a quote | 3 |
| [`/fleet/executive-sprinter`](app/fleet/executive-sprinter/page.tsx) | Built for the corporate group · A mobile meeting room · Roadshows, stop after stop · Luggage without the squeeze · Who it suits · How to request a quote | 3 |
| [`/fleet/luxury-suv`](app/fleet/luxury-suv/page.tsx) | When a sedan won’t cut it · A cabin with real space · Presence at the curb · Luggage-heavy arrivals · Who it suits · How to request a quote | 3 |
| [`/fleet/motor-coach`](app/fleet/motor-coach/page.tsx) | Built for the largest groups · Long-distance in comfort · Everything a charter needs · Conferences & long-haul charters · Who it suits · How to request a quote | 4 |
| [`/fleet/shuttle-coach`](app/fleet/shuttle-coach/page.tsx) | The right size for the crowd · Employee & hotel shuttles · Event groups, handled · A comfortable, practical cabin · Who it suits · How to request a quote | 4 |
| [`/fleet/stretch-limousine`](app/fleet/stretch-limousine/page.tsx) | Made for the milestone · An interior that sets the mood · Presentation worth the photos · Weddings, done right · Who it suits · How to request a quote | 3 |

### Airports subpages (7)

| URL | Feature sections | FAQs |
| --- | --- | ---: |
| [`/airports/airport-meet-and-greet`](app/airports/airport-meet-and-greet/page.tsx) | 01 · We track your flight · 02 · Your chauffeur parks and waits · 03 · Greeted by name · 04 · Luggage assistance · 05 · Escorted to the vehicle · 06 · The drive to your door | 6 |
| [`/airports/bwi`](app/airports/bwi/page.tsx) | Plan your BWI pickup · Choose the right vehicle · Departure timing · Meet-and-Greet in Baggage Claim · Connecting Baltimore, Bethesda, Silver Spring & DC · Custom quotes | 4 |
| [`/airports/dca`](app/airports/dca/page.tsx) | Plan your DCA pickup · Choose the right vehicle · Departure timing · Curbside & Terminal Baggage Claim Greeting · Serving the Entire Capital Corridor · Custom quotes | 4 |
| [`/airports/iad`](app/airports/iad/page.tsx) | Plan your IAD pickup · Choose the right vehicle · Departure timing · Main Terminal & Baggage Level Meet · Private flights · Direct Toll Road Transit to DC & Northern Virginia | 4 |
| [`/airports/mtn`](app/airports/mtn/page.tsx) | Plan your MTN pickup · Choose the right vehicle · Departure timing · Meeting point · Fast Highway Access to Baltimore & Annapolis · Discreet service | 4 |
| [`/airports/orf`](app/airports/orf/page.tsx) | Plan your ORF pickup · Choose the right vehicle · Departure timing · Arrival Protocol at Norfolk International · Connecting Virginia Beach & Hampton Roads · Custom quotes | 3 |
| [`/airports/ric`](app/airports/ric/page.tsx) | Plan your RIC pickup · Choose the right vehicle · Departure timing · Richmond Terminal Meet Services · Intercity Route Between Richmond & Washington DC · Custom quotes | 4 |

### Locations subpages (12)

| URL | Feature sections | FAQs |
| --- | --- | ---: |
| [`/locations/alexandria-va`](app/locations/alexandria-va/page.tsx) | Old Town and beyond · Airport connections · Corporate & federal · Weddings & waterfront events · Recommended vehicles | 5 |
| [`/locations/arlington-va`](app/locations/arlington-va/page.tsx) | Arlington, corridor to corridor · Minutes from Reagan National · Government & defense · Evenings & celebrations · Recommended vehicles | 5 |
| [`/locations/baltimore-md`](app/locations/baltimore-md/page.tsx) | The harbor city, covered · Minutes from BWI · Corporate, medical & conventions · Harbor events & weddings · Recommended vehicles | 5 |
| [`/locations/bethesda-md`](app/locations/bethesda-md/page.tsx) | Downtown Bethesda and the Pike · Airport connections · Medical, biotech & corporate · Dining, galas & weddings · Recommended vehicles | 5 |
| [`/locations/chevy-chase-md`](app/locations/chevy-chase-md/page.tsx) | An address right on the DC line · Airport connections · Private & executive clients · Galas, weddings & social events · Recommended vehicles | 5 |
| [`/locations/mclean-va`](app/locations/mclean-va/page.tsx) | Residential McLean, served discreetly · Equidistant to two airports · Executive & private clients · Galas, weddings & private events · Recommended vehicles | 5 |
| [`/locations/reston-va`](app/locations/reston-va/page.tsx) | Reston Town Center and the corridor · Closest to Dulles · Technology & contracting · Dining, events & weddings · Recommended vehicles | 5 |
| [`/locations/rockville-md`](app/locations/rockville-md/page.tsx) | The county seat and the Pike District · Airport connections · Biotech & corporate · Events, courts & weddings · Recommended vehicles | 5 |
| [`/locations/silver-spring-md`](app/locations/silver-spring-md/page.tsx) | Downtown Silver Spring and the DC edge · Airport connections · Federal & corporate · Nightlife, events & weddings · Recommended vehicles | 5 |
| [`/locations/springfield-va`](app/locations/springfield-va/page.tsx) | Our home city · Central to all three airports · Corporate & government · Events, weddings & group travel · Nationwide affiliate network · Recommended vehicles | 5 |
| [`/locations/tysons-va`](app/locations/tysons-va/page.tsx) | The business capital of NoVA · Closest to Dulles · Corporate & roadshows · Shopping, dining & events · Recommended vehicles | 5 |
| [`/locations/washington-dc`](app/locations/washington-dc/page.tsx) | The District, end to end · Airport connections · Government & corporate · Visiting delegations · Events, galas & weddings · Recommended vehicles | 6 |

### Corporate subpages (4)

| URL | Feature sections | FAQs |
| --- | --- | ---: |
| [`/corporate/accounts`](app/corporate/accounts/page.tsx) | Guided onboarding · Traveler preferences · Authorized bookers · Account billing · Human dispatch, 24/7 | 2 |
| [`/corporate/government`](app/corporate/government/page.tsx) | Confidential by default · Punctual arrivals · Visiting delegations · Professional chauffeurs · Limited itinerary sharing · Capital-region fluency | 3 |
| [`/corporate/meeting-events`](app/corporate/meeting-events/page.tsx) | Executive meetings · Conference support · Hosted programs · Hotel-to-venue shuttles · Attendee movement · Dispatch that adapts | 2 |
| [`/corporate/roadshows`](app/corporate/roadshows/page.tsx) | One plan, every city · Clear timing for every leg · Timing between meetings · Dispatch that keeps step · Consistency across cities · Discreet principals | 5 |

### Events subpages (4)

| URL | Feature sections | FAQs |
| --- | --- | ---: |
| [`/events/conferences`](app/events/conferences/page.tsx) | Attendee shuttles · Batched airport arrivals · Venue loops · Motor coaches & 14-passenger vans · Dispatch that adapts · Capacity that scales | 5 |
| [`/events/galas`](app/events/galas/page.tsx) | Black-tie arrivals · Red-carpet timing · Sedans & limousines · Guest coordination · The evening’s end · Discreet, formal chauffeurs | 5 |
| [`/events/private-events`](app/events/private-events/page.tsx) | Birthdays & anniversaries · Nights out · Virginia wine tours · City tours · Flexible hourly service · The right vehicle | 5 |
| [`/events/weddings`](app/events/weddings/page.tsx) | The couple’s car · The wedding party · Guest shuttles · After-party transfers · One timeline, one plan · A chauffeur who elevates it | 5 |

## Shared UI

- [Root layout](app/layout.tsx) sets English, icons, viewport themes, default title and description, and the metadata base `https://skylineworldwidetrans.com`. Vercel Analytics mounts in production. Individual views include their own navigation and footer.
- [detail-page.tsx](components/detail-page.tsx) exports SiteHeader, SiteFooter and DetailPage. Each of the 40 subpages supplies a typed DetailPageData object with a hero, breadcrumbs, stats, feature sections, gallery, FAQ accordion, related links and final quote prompt. Change individual copy in the route file and common layout here.
- [skyline-pages.tsx](components/skyline-pages.tsx) owns pageData for the seven SkylinePage entries. It renders a hero, cards, related links when supplied and a closing call to action. Cards without a destination default to /quote.
- [skyline-homepage.tsx](components/skyline-homepage.tsx) selects models from [lib/fleet.ts](lib/fleet.ts) and maintains its own service cards, footer links and mobile actions. Check these alongside shared navigation when changing URLs.
- [fleet-page-view.tsx](components/fleet-page-view.tsx) owns filters and FAQs. Model photos and capacities come from lib/fleet.ts. The model catalog and six vehicle-class detail routes are maintained separately. [airports-page-view.tsx](components/airports-page-view.tsx) owns the airport cards and FAQs.
- [motion.tsx](components/motion.tsx) combines Motion and GSAP ScrollTrigger for parallax, reveals, staggered items and navbar behavior. It includes reduced-motion handling.
- [globals.css](app/globals.css) imports [mobile-nav.css](app/mobile-nav.css), Tailwind v4, animation and shadcn styles. Google Fonts supplies Inter and Cormorant Garamond. The visual design pairs dark photography with warm light sections. See [button.tsx](components/ui/button.tsx) and [cn](lib/utils.ts) for the button primitive and class merging.
- [public/images](public/images) holds site photography and [public/fleet](public/fleet) holds 15 optimized vehicle scenes. Original reference files remain in [public/pics](public/pics). Preserve exact filename spelling and URL encoding. The img helper passes through local paths and HTTP URLs and expands bare Unsplash IDs. Image optimization is disabled in Next config.

## Reservations

1. Home links to /quote. The /quote and /book routes share [ReservationForm](components/reservation-form.tsx). Trip options are airport, point-to-point, hourly and group. Fleet links pass the vehicle name in the vehicle query parameter. Group vehicles select Group unless a trip is specified.
2. [POST /api/reservation](app/api/reservation/route.ts) validates tripType, pickup, date, name, phone and email. The form includes stops, luggage, timing and special requirements. It requests a quote only. Booking requires dispatch confirmation.
3. Set RESERVATION_WEBHOOK_URL on the server. A successful webhook response returns a SKY reference. Missing configuration, timeout or a failed response returns 503 and the form offers an email draft and phone fallback. No app database is configured.
4. WhatsApp uses Skyline's WhatsApp number, (703) 501-6008, through [lib/site.ts](lib/site.ts). NEXT_PUBLIC_WHATSAPP_NUMBER overrides it with international digits only. An empty value disables the link.

## Development

The private package is named `my-project` at version 0.1.0. [package.json](package.json) specifies pnpm 12.3.4, Next.js 16.4.3, React 19, TypeScript 5.7.3, Tailwind 4 and Lucide icons. Both npm and pnpm lockfiles exist. Use the declared pnpm version to keep dependency changes consistent.

| Command | Purpose |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Run the development server |
| `pnpm exec tsc --noEmit --incremental false` | Run a separate type check without writing the incremental cache |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |

[tsconfig.json](tsconfig.json) enables strict mode and maps `@/*` to the repository root. [next.config.mjs](next.config.mjs) ignores TypeScript build errors, so check types separately. No lint or test script is declared. [AGENTS.md](AGENTS.md) requires reading the relevant installed guide in `node_modules/next/dist/docs/` before writing code.

## Open items

- Verify the live webhook, WhatsApp account, fleet capacities, XT6 availability and business policies with management. See [photo credits](public/photo-credits.txt) for BWI and XT6 licensing. [lib/scenes.ts](lib/scenes.ts) maps hero and related-card imagery. The DC hero, vehicle scenes and optimized WebP illustrations in public/heroes are representative. The previous low-resolution public/chauffeur set is unused. Desktop navigation opens on hover and supports keyboard activation. The quote form uses a native trip type select for Airport, Point to point, Hourly and Group. WhatsApp uses a single floating [icon link](components/whatsapp-link.tsx) in the root layout.
- Only add approved reviews to approvedGroupReviews. The empty section stays hidden. Client login remains informational.
- Claims on the site were checked against skylineworldwidetrans.com in December 2026. Unsupported specifics were removed: the 500+ city count, dedicated coordinators and manifests, traveler profiles and cost-center statements, named FBOs and plane-side access, background-check and protocol claims, approval workflows and vehicle guarantees. Confirm new claims with the operator before adding them.
- Compare Terms with the approved policy before publishing. Review omitted website clauses, fees, cancellations, substitutions, alcohol, affiliate standards and privacy disclosures. The quote revision leaves legal provisions unchanged.
- **Search metadata.** The 40 detail routes include canonical and Open Graph metadata. Fleet, airports, booking, privacy and terms have canonical URLs. Home and six SkylinePage routes inherit root metadata. No sitemap or robots file was found under app or public.
- **Maintenance.** When adding a subpage, update the relevant directory or cards, breadcrumbs, related links, metadata and this index. Check mobile and desktop navigation, keyboard focus, image references, reservation errors and the production build. Confirm business claims and contact details with the operator.

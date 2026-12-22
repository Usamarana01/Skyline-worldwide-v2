# Skyline chauffeur website review

## Tasks

- [x] Inventory every route, including shortcuts and the quote endpoint.
- [x] Simplify desktop navigation and make subpages easy to reach by keyboard and phone.
- [x] Place one WhatsApp button at bottom right, clear of mobile actions.
- [x] Prepare airport, fleet, business, event and regional chauffeur scenes.
- [x] Match heroes, feature cards and galleries to the route.
- [x] Check every route at desktop, tablet and phone widths.
- [x] Verify menus, FAQs, quote selection and local images and links.
- [x] Refresh the visual review and verify the production build.

- [x] Replace undersized hero crops and check every rendered source is at least 1,500 pixels wide.
- [x] Inspect all 42 active images for faces, misplaced passengers and door alignment.
- [x] Review feature card topics and vehicle galleries. Check for duplicate images within each feature grid and gallery.
- [x] Verify desktop hover, Escape, keyboard activation and mobile menu buttons.
- [x] Verify all four trip types in the dropdown, conditional fields and group vehicle preselection.

- [x] Check homepage icons and credentials at 25 viewport sizes against the sticky controls.
- [x] Verify hero stat visibility on 40 detail pages at 16 sizes and check mobile WhatsApp clearance.

## Pages

All 55 routes were rendered in local Chrome at 390, 1024 and 1366 pixels. Each tick covers the hero, visible card layout where present, image paths, heading structure, quote and WhatsApp links, local destinations, FAQ expansion and overflow checks. The [interactive review](skyline-review.html) includes desktop and phone captures, content and individual image paths. The counts include the two alternative URLs.

- [x] [`/`](app/page.tsx) · [Hero](public/heroes/capitol-panorama.webp) 1817 x 866 · 10 illustrated cards and gallery items · 0 FAQs
- [x] [`/about`](app/about/page.tsx) · [Hero](public/heroes/business.webp) 1672 x 941 · 7 illustrated cards and gallery items · 0 FAQs
- [x] [`/airports`](app/airports/page.tsx) · [Hero](public/heroes/jet.webp) 1672 x 941 · 6 illustrated cards and gallery items · 3 FAQs
- [x] [`/airports/airport-meet-and-greet`](app/airports/airport-meet-and-greet/page.tsx) · [Hero](public/heroes/welcome.webp) 1672 x 941 · 12 illustrated cards and gallery items · 6 FAQs
- [x] [`/airports/bwi`](app/airports/bwi/page.tsx) · [Hero](public/heroes/arrival.webp) 1672 x 941 · 13 illustrated cards and gallery items · 4 FAQs
- [x] [`/airports/dca`](app/airports/dca/page.tsx) · [Hero](public/heroes/terminal.webp) 1672 x 941 · 13 illustrated cards and gallery items · 4 FAQs
- [x] [`/airports/iad`](app/airports/iad/page.tsx) · [Hero](public/heroes/terminal.webp) 1672 x 941 · 13 illustrated cards and gallery items · 4 FAQs
- [x] [`/airports/mtn`](app/airports/mtn/page.tsx) · [Hero](public/heroes/jet.webp) 1672 x 941 · 13 illustrated cards and gallery items · 4 FAQs
- [x] [`/airports/orf`](app/airports/orf/page.tsx) · [Hero](public/heroes/arrival.webp) 1672 x 941 · 13 illustrated cards and gallery items · 4 FAQs
- [x] [`/airports/ric`](app/airports/ric/page.tsx) · [Hero](public/heroes/welcome.webp) 1672 x 941 · 13 illustrated cards and gallery items · 4 FAQs
- [x] [`/book`](app/book/page.tsx) · [Hero](public/heroes/estimate.webp) 1672 x 941 · 0 illustrated cards and gallery items · 0 FAQs
- [x] [`/client-login`](app/client-login/page.tsx) · [Hero](public/heroes/schedule.webp) 1672 x 941 · 7 illustrated cards and gallery items · 0 FAQs
- [x] [`/contact`](app/contact/page.tsx) · [Hero](public/heroes/dispatch.webp) 1672 x 941 · 7 illustrated cards and gallery items · 0 FAQs
- [x] [`/corporate`](app/corporate/page.tsx) · [Hero](public/heroes/city.webp) 1672 x 941 · 7 illustrated cards and gallery items · 0 FAQs
- [x] [`/corporate/accounts`](app/corporate/accounts/page.tsx) · [Hero](public/heroes/schedule.webp) 1672 x 941 · 12 illustrated cards and gallery items · 4 FAQs
- [x] [`/corporate/government`](app/corporate/government/page.tsx) · [Hero](public/images/dc-chauffeur.webp) 1902 x 827 · 12 illustrated cards and gallery items · 5 FAQs
- [x] [`/corporate/meeting-events`](app/corporate/meeting-events/page.tsx) · [Hero](public/heroes/van.webp) 1586 x 992 · 12 illustrated cards and gallery items · 2 FAQs
- [x] [`/corporate/roadshows`](app/corporate/roadshows/page.tsx) · [Hero](public/heroes/lineup.webp) 1672 x 941 · 12 illustrated cards and gallery items · 5 FAQs
- [x] [`/events`](app/events/page.tsx) · [Hero](public/heroes/evening.webp) 1672 x 941 · 7 illustrated cards and gallery items · 0 FAQs
- [x] [`/events/conferences`](app/events/conferences/page.tsx) · [Hero](public/heroes/shuttle.webp) 1672 x 941 · 12 illustrated cards and gallery items · 5 FAQs
- [x] [`/events/galas`](app/events/galas/page.tsx) · [Hero](public/heroes/evening.webp) 1672 x 941 · 12 illustrated cards and gallery items · 5 FAQs
- [x] [`/events/private-events`](app/events/private-events/page.tsx) · [Hero](public/heroes/limousine.webp) 1585 x 992 · 12 illustrated cards and gallery items · 5 FAQs
- [x] [`/events/weddings`](app/events/weddings/page.tsx) · [Hero](public/heroes/bridal.webp) 1672 x 941 · 12 illustrated cards and gallery items · 5 FAQs
- [x] [`/fleet`](app/fleet/page.tsx) · [Hero](public/heroes/lineup.webp) 1672 x 941 · 22 illustrated cards and gallery items · 2 FAQs
- [x] [`/fleet/executive-sedan`](app/fleet/executive-sedan/page.tsx) · [Hero](public/heroes/sedan.webp) 1588 x 991 · 12 illustrated cards and gallery items · 3 FAQs
- [x] [`/fleet/executive-sprinter`](app/fleet/executive-sprinter/page.tsx) · [Hero](public/heroes/van.webp) 1586 x 992 · 12 illustrated cards and gallery items · 3 FAQs
- [x] [`/fleet/luxury-suv`](app/fleet/luxury-suv/page.tsx) · [Hero](public/heroes/suv.webp) 1586 x 992 · 12 illustrated cards and gallery items · 3 FAQs
- [x] [`/fleet/motor-coach`](app/fleet/motor-coach/page.tsx) · [Hero](public/heroes/motorcoach.webp) 1672 x 941 · 12 illustrated cards and gallery items · 4 FAQs
- [x] [`/fleet/shuttle-coach`](app/fleet/shuttle-coach/page.tsx) · [Hero](public/heroes/shuttle.webp) 1672 x 941 · 12 illustrated cards and gallery items · 4 FAQs
- [x] [`/fleet/stretch-limousine`](app/fleet/stretch-limousine/page.tsx) · [Hero](public/heroes/limousine.webp) 1585 x 992 · 12 illustrated cards and gallery items · 3 FAQs
- [x] [`/locations`](app/locations/page.tsx) · [Hero](public/heroes/city.webp) 1672 x 941 · 8 illustrated cards and gallery items · 0 FAQs
- [x] [`/locations/alexandria-va`](app/locations/alexandria-va/page.tsx) · [Hero](public/heroes/town.webp) 1672 x 941 · 11 illustrated cards and gallery items · 5 FAQs
- [x] [`/locations/arlington-va`](app/locations/arlington-va/page.tsx) · [Hero](public/heroes/city.webp) 1672 x 941 · 11 illustrated cards and gallery items · 5 FAQs
- [x] [`/locations/baltimore-md`](app/locations/baltimore-md/page.tsx) · [Hero](public/heroes/harbor.webp) 1672 x 941 · 11 illustrated cards and gallery items · 5 FAQs
- [x] [`/locations/bethesda-md`](app/locations/bethesda-md/page.tsx) · [Hero](public/heroes/city.webp) 1672 x 941 · 11 illustrated cards and gallery items · 5 FAQs
- [x] [`/locations/chevy-chase-md`](app/locations/chevy-chase-md/page.tsx) · [Hero](public/heroes/town.webp) 1672 x 941 · 11 illustrated cards and gallery items · 5 FAQs
- [x] [`/locations/mclean-va`](app/locations/mclean-va/page.tsx) · [Hero](public/heroes/town.webp) 1672 x 941 · 11 illustrated cards and gallery items · 5 FAQs
- [x] [`/locations/reston-va`](app/locations/reston-va/page.tsx) · [Hero](public/heroes/suv.webp) 1586 x 992 · 11 illustrated cards and gallery items · 5 FAQs
- [x] [`/locations/rockville-md`](app/locations/rockville-md/page.tsx) · [Hero](public/heroes/city.webp) 1672 x 941 · 11 illustrated cards and gallery items · 5 FAQs
- [x] [`/locations/silver-spring-md`](app/locations/silver-spring-md/page.tsx) · [Hero](public/heroes/evening.webp) 1672 x 941 · 11 illustrated cards and gallery items · 5 FAQs
- [x] [`/locations/springfield-va`](app/locations/springfield-va/page.tsx) · [Hero](public/heroes/van.webp) 1586 x 992 · 12 illustrated cards and gallery items · 5 FAQs
- [x] [`/locations/tysons-va`](app/locations/tysons-va/page.tsx) · [Hero](public/heroes/city.webp) 1672 x 941 · 11 illustrated cards and gallery items · 5 FAQs
- [x] [`/locations/washington-dc`](app/locations/washington-dc/page.tsx) · [Hero](public/images/dc-chauffeur.webp) 1902 x 827 · 12 illustrated cards and gallery items · 6 FAQs
- [x] [`/privacy`](app/privacy/page.tsx) · [Hero](public/images/car-interior.jpg) 1800 x 1440 · 0 illustrated cards and gallery items · 0 FAQs
- [x] [`/quote`](app/quote/page.tsx) · [Hero](public/heroes/estimate.webp) 1672 x 941 · 0 illustrated cards and gallery items · 0 FAQs
- [x] [`/services`](app/services/page.tsx) · [Hero](public/heroes/sedan.webp) 1588 x 991 · 7 illustrated cards and gallery items · 0 FAQs
- [x] [`/services/airport-transfers`](app/services/airport-transfers/page.tsx) · [Hero](public/heroes/arrival.webp) 1672 x 941 · 12 illustrated cards and gallery items · 4 FAQs
- [x] [`/services/corporate-transportation`](app/services/corporate-transportation/page.tsx) · [Hero](public/heroes/business.webp) 1672 x 941 · 12 illustrated cards and gallery items · 4 FAQs
- [x] [`/services/events-roadshows`](app/services/events-roadshows/page.tsx) · [Hero](public/images/dc-chauffeur.webp) 1902 x 827 · 12 illustrated cards and gallery items · 5 FAQs
- [x] [`/services/group-transportation`](app/services/group-transportation/page.tsx) · [Hero](public/heroes/van.webp) 1586 x 992 · 12 illustrated cards and gallery items · 4 FAQs
- [x] [`/services/hourly-charter`](app/services/hourly-charter/page.tsx) · [Hero](public/heroes/schedule.webp) 1672 x 941 · 12 illustrated cards and gallery items · 5 FAQs
- [x] [`/services/point-to-point`](app/services/point-to-point/page.tsx) · [Hero](public/images/executive-sedan.jpg) 2400 x 1600 · 12 illustrated cards and gallery items · 5 FAQs
- [x] [`/services/weddings`](app/services/weddings/page.tsx) · [Hero](public/heroes/bridal.webp) 1672 x 941 · 12 illustrated cards and gallery items · 4 FAQs
- [x] [`/terms`](app/terms/page.tsx) · [Hero](public/heroes/schedule.webp) 1672 x 941 · 0 illustrated cards and gallery items · 0 FAQs
- [x] [`/weddings`](app/weddings/page.tsx) · [Hero](public/heroes/bridal.webp) 1672 x 941 · 12 illustrated cards and gallery items · 5 FAQs

## Release checks outside this UI pass

- [ ] Confirm the US number receives WhatsApp messages on the approved account. Only the link target was tested.
- [ ] Configure and test live quote delivery with dispatch. Browser tests used a simulated response.
- [ ] Approve the illustrative chauffeur and vehicle imagery, fleet capacities and operating claims.
- [ ] Provide approved group reviews and complete the business review of legal policies before publishing.

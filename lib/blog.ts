// Blog posts for /blog. Each post answers one real customer search and links back to the
// service, fleet and airport pages it relates to.
//
// Facts about Skyline follow the claims policy: only what the old site, the Terms page
// and Skyline's confirmed answers support (fleet capacities, alcohol ban, no guaranteed
// make or model, grace periods). Outside facts name their source in `sources`.
//
// Inline links in text use [label](/path). Keep paragraphs plain text otherwise.

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { type: 'note'; title: string; text: string }

export type BlogPost = {
  slug: string
  /** Shown on the page as the H1. */
  title: string
  /** <title> tag, kept under about 60 characters before the brand suffix. */
  metaTitle: string
  /** Meta description, about 150 characters. */
  description: string
  /** Short label above the title. */
  category: string
  /** One-line summary for the blog index card. */
  excerpt: string
  published: string
  updated: string
  readMinutes: number
  heroImage: string
  heroAlt: string
  /** The search this post is written to answer, then close variants used in the text. */
  keywords: string[]
  body: BlogBlock[]
  faqs: { q: string; a: string }[]
  related: { label: string; href: string; eyebrow: string }[]
  sources: { label: string; href: string }[]
}

export const BLOG_POSTS: BlogPost[] = [
  // ---------------------------------------------------------------------------
  {
    slug: 'dulles-vs-reagan-vs-bwi-which-dc-airport',
    title: 'Dulles, Reagan or BWI: which Washington DC airport should you fly into?',
    metaTitle: 'Dulles vs Reagan vs BWI: Which DC Airport to Fly Into',
    description:
      'IAD, DCA or BWI? Compare distance to downtown DC, airlines, international flights and the best way into the city from each airport, with tips for a smooth pickup.',
    category: 'Airport guide',
    excerpt:
      'Three airports serve the capital. Here is how Reagan National, Dulles and BWI compare on distance, flights and the trip into the city.',
    published: '2026-12-22',
    updated: '2026-12-22',
    readMinutes: 7,
    heroImage: '/heroes/terminal.webp',
    heroAlt: 'Airport terminal arrivals hall',
    keywords: [
      'which DC airport to fly into',
      'Dulles vs Reagan',
      'IAD vs DCA vs BWI',
      'BWI to DC',
      'Dulles airport to DC',
      'Washington DC airport car service',
    ],
    body: [
      {
        type: 'p',
        text: 'Washington is served by three major airports: Ronald Reagan Washington National (DCA) in Arlington, Washington Dulles International (IAD) in Northern Virginia, and Baltimore/Washington International Thurgood Marshall (BWI) in Maryland. Fares, flight times and the drive into the city differ a lot between them, so the right choice depends on where you are flying from and where you are staying.',
      },
      {
        type: 'p',
        text: 'This guide compares the three side by side, then walks through the best ways to get from each airport into DC.',
      },
      { type: 'h2', text: 'The short answer', id: 'short-answer' },
      {
        type: 'ul',
        items: [
          'Choose Reagan National (DCA) if you are flying domestically and staying downtown, on Capitol Hill, in Arlington or in Alexandria. It is the closest airport to the city by far.',
          'Choose Dulles (IAD) for most international flights, for long nonstop routes, and if you are staying in Tysons, Reston, Herndon or elsewhere in western Fairfax and Loudoun.',
          'Choose BWI if your fare is noticeably lower, if you are flying Southwest, or if your trip takes you to Baltimore, Annapolis, Columbia or the Maryland suburbs.',
        ],
      },
      { type: 'h2', text: 'DCA, IAD and BWI compared', id: 'compared' },
      {
        type: 'table',
        caption: 'Distances are approximate road miles to downtown Washington.',
        head: ['', 'Reagan National (DCA)', 'Dulles (IAD)', 'BWI Marshall (BWI)'],
        rows: [
          ['Location', 'Arlington, VA', 'Dulles, VA', 'Linthicum, MD'],
          ['Distance to downtown DC', 'About 4 miles', 'About 26 miles', 'About 30 to 35 miles'],
          ['Best for', 'Domestic trips, downtown stays', 'International and long-haul flights', 'Lower fares, Baltimore and Maryland'],
          ['Largest airlines', 'American Airlines', 'United Airlines (hub)', 'Southwest Airlines'],
          ['International flights', 'Very few (limited preclearance routes)', 'The region’s main international gateway', 'A small number'],
          ['Rail link', 'Metro Blue and Yellow lines at the terminal', 'Metro Silver Line at the airport', 'Amtrak and MARC at BWI Rail Station, by shuttle'],
        ],
      },
      { type: 'h2', text: 'Reagan National (DCA): closest to the city', id: 'dca' },
      {
        type: 'p',
        text: 'DCA sits on the Potomac just across from the National Mall. On a clear road the drive to downtown is short, which makes it the favorite of business travelers with meetings in the city or on the Hill.',
      },
      {
        type: 'p',
        text: 'The trade-off is reach. A federal perimeter rule limits most nonstop flights from DCA to destinations within 1,250 miles, with a small number of exemptions for longer routes. The airport also has no regular customs facility for arriving international flights. If you are coming from the West Coast or from overseas, you will usually land at Dulles instead.',
      },
      {
        type: 'p',
        text: 'More on pickups here: [Reagan National car service](/airports/dca).',
      },
      { type: 'h2', text: 'Dulles (IAD): the international gateway', id: 'iad' },
      {
        type: 'p',
        text: 'Dulles is the region’s main international airport and a United Airlines hub, with nonstop service to Europe, the Middle East, Asia, Africa and Latin America. It is also the natural choice for anyone staying in the Dulles technology corridor, from Tysons out to Reston, Herndon and Ashburn.',
      },
      {
        type: 'p',
        text: 'Downtown DC is about 26 miles away. By car the usual route is the Dulles Access Road and I-66, which typically takes 35 to 50 minutes depending on the time of day and can take longer in weekday rush hours. The Metro Silver Line now stops at the airport, which is a good budget option if you are travelling light.',
      },
      {
        type: 'p',
        text: 'International arrivals take longer to clear. Plan your onward schedule with immigration, baggage claim and customs in mind, especially on a busy afternoon bank of European arrivals. More on pickups here: [Dulles airport car service](/airports/iad).',
      },
      { type: 'h2', text: 'BWI Marshall: often the best fare', id: 'bwi' },
      {
        type: 'p',
        text: 'BWI is closer to Baltimore than to Washington, but many DC travelers choose it because fares are often lower and Southwest runs a large operation there. It is also the closest major airport to Annapolis, Columbia and Fort Meade.',
      },
      {
        type: 'p',
        text: 'Getting to DC from BWI is the longest of the three trips. By road it is roughly 30 to 35 miles, usually via the Baltimore-Washington Parkway or I-95, and weekday traffic around the Beltway can stretch it considerably. By rail, a free shuttle runs to BWI Rail Station, where Amtrak and MARC Penn Line trains go to Union Station. More on pickups here: [BWI car service](/airports/bwi).',
      },
      { type: 'h2', text: 'Getting into DC: car, Metro or train', id: 'getting-into-dc' },
      {
        type: 'p',
        text: 'Public transport works well if you are one person with a carry-on and no fixed meeting time. A private car makes more sense when you are travelling with checked bags, children or colleagues, arriving late at night, or heading somewhere a train does not reach directly, such as a hotel in Tysons or a home in Potomac.',
      },
      {
        type: 'p',
        text: 'With a booked chauffeur, the flight is tracked so the pickup moves with delays and early arrivals. At Skyline, for example, the grace period after landing is 30 minutes for domestic flights and 45 minutes for international flights before waiting time applies, and a meet-and-greet inside the terminal is available as an extra-fee option. For domestic flights your chauffeur meets you at the baggage carousel where the airport allows it, and for international flights outside customs. See our [Terms](/terms) for the full policy.',
      },
      { type: 'h2', text: 'Tips for a smooth airport pickup', id: 'pickup-tips' },
      {
        type: 'ol',
        items: [
          'Share your flight number when you book, not just the landing time. That is what lets dispatch follow delays and gate changes.',
          'Tell dispatch how many passengers and bags to expect, including golf bags, car seats or anything oversized, so the right vehicle is sent.',
          'Keep your phone on after landing and send a short message once you have your bags.',
          'For return trips, allow extra time for security at Dulles and BWI on weekday mornings and before holidays.',
          'Flying privately? Martin State Airport (MTN) near Baltimore handles private and charter flights, and we serve it too. See [Martin State](/airports/mtn).',
        ],
      },
      {
        type: 'p',
        text: 'Whichever airport you choose, Skyline Worldwide Chauffeured Transportation covers all three, as well as Richmond (RIC), Norfolk (ORF) and Martin State (MTN), with 24/7 dispatch. Compare options on our [airport transfers](/services/airport-transfers) page or [request a quote](/quote).',
      },
    ],
    faqs: [
      {
        q: 'Which airport is closest to downtown Washington DC?',
        a: 'Reagan National (DCA) is the closest, about 4 miles from downtown in Arlington, Virginia. Dulles is about 26 miles away and BWI about 30 to 35 miles.',
      },
      {
        q: 'Is it better to fly into Dulles or Reagan?',
        a: 'For domestic flights and a stay in central DC, Reagan is usually more convenient. For international and long-distance flights, or a stay in Tysons, Reston or Loudoun County, Dulles is often the better choice.',
      },
      {
        q: 'How do I get from BWI to Washington DC?',
        a: 'By road the trip is roughly 30 to 35 miles via the Baltimore-Washington Parkway or I-95. By rail, take the free shuttle to BWI Rail Station and an Amtrak or MARC Penn Line train to Union Station.',
      },
      {
        q: 'Does my chauffeur wait if my flight is delayed?',
        a: 'Skyline tracks your flight and adjusts the pickup. The grace period after landing is 30 minutes for domestic and 45 minutes for international flights; waiting time charges apply after that.',
      },
    ],
    related: [
      { eyebrow: 'Airport', label: 'Dulles · IAD', href: '/airports/iad' },
      { eyebrow: 'Airport', label: 'Reagan National · DCA', href: '/airports/dca' },
      { eyebrow: 'Service', label: 'Airport transfers', href: '/services/airport-transfers' },
    ],
    sources: [
      { label: 'Upgraded Points: Which DC airport to fly into (updated July 2026)', href: 'https://upgradedpoints.com/travel/airports/which-dc-airport-iad-dca-bwi/' },
      { label: 'Skyline Terms & Conditions', href: '/terms' },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'virginia-wine-tour-with-a-chauffeur',
    title: 'How to plan a chauffeured Virginia wine tour from DC',
    metaTitle: 'Virginia Wine Tours from DC: How to Plan a Chauffeured Day',
    description:
      'Plan a private Loudoun County wine tour from Washington DC: how many wineries to visit, reservations, group sizes, timing, and choosing the right chauffeured vehicle.',
    category: 'Wine country',
    excerpt:
      'Loudoun County has more than 50 wineries about 25 miles from DC. Here is how to plan a relaxed, well-timed day with a private driver.',
    published: '2026-12-22',
    updated: '2026-12-22',
    readMinutes: 7,
    heroImage: '/heroes/town.webp',
    heroAlt: 'Chauffeured car on a country road in Northern Virginia',
    keywords: [
      'Virginia wine tours from DC',
      'Loudoun County wine tour',
      'wine tour limo Northern Virginia',
      'private wine tour with driver',
      'chauffeured wine tour Virginia',
    ],
    body: [
      {
        type: 'p',
        text: 'Virginia wine country starts less than an hour from the capital. Loudoun County, which calls itself DC’s Wine Country, has more than 50 wineries and tasting rooms about 25 miles west of Washington, according to Visit Loudoun. Further out, Fauquier County and the Charlottesville area make for a longer but rewarding day.',
      },
      {
        type: 'p',
        text: 'A private driver means nobody in your group has to stay sober, watch the clock or navigate country roads after dark. This guide covers how to plan the day so it feels relaxed rather than rushed.',
      },
      { type: 'h2', text: 'Pick an area, not just wineries', id: 'pick-an-area' },
      {
        type: 'p',
        text: 'The best wine days keep the driving between stops short. Loudoun’s wineries cluster in a few areas, so choose one or two and pick wineries within them:',
      },
      {
        type: 'ul',
        items: [
          'Leesburg: close to a dozen wineries within a short drive of downtown, and the easiest area to reach from DC, Tysons and Reston.',
          'Purcellville, Hillsboro and Bluemont: the Blue Ridge foothills to the west, with mountain views and a slower pace.',
          'Middleburg: horse country to the south, with historic villages that pair well with lunch.',
        ],
      },
      { type: 'h2', text: 'How many wineries in one day?', id: 'how-many' },
      {
        type: 'p',
        text: 'Three wineries is the comfortable number for most groups, and it is what many organized Loudoun tours schedule. Two leaves time for a long lunch. Four is possible, but tastings start to blur and you spend more of the day in the car.',
      },
      {
        type: 'p',
        text: 'As a rule of thumb, allow about an hour to an hour and a half at each winery, plus the drive out and back. From central DC, a three-winery day in Loudoun usually runs six to seven hours door to door. These are planning estimates, so build in some slack.',
      },
      { type: 'h2', text: 'Book tastings ahead, especially for groups', id: 'reservations' },
      {
        type: 'p',
        text: 'Many Virginia wineries now ask groups to reserve, and some turn away larger parties that arrive without a booking. At the time of writing, for example, Willowcroft Farm Vineyards in Leesburg asks groups of 7 to 12 to reserve a table and groups over 12 to contact the winery first, and notes that its lot cannot fit full-size buses.',
      },
      {
        type: 'ul',
        items: [
          'Reserve each tasting for a set time, and share the schedule with your chauffeur company so the route is planned around it.',
          'Ask each winery about group size limits and whether a limousine, van or bus can reach the tasting room.',
          'Check food rules. Many wineries welcome picnics but do not allow outside alcohol.',
          'Weekends from spring through the fall harvest are the busiest, so book early for Saturdays.',
        ],
      },
      { type: 'h2', text: 'Choose the right vehicle for your group', id: 'vehicle' },
      {
        type: 'p',
        text: 'Match the vehicle to your headcount first, then to the roads. Narrow winery lanes and small gravel lots are easier in a sedan, SUV or van than in a full-size coach. Skyline’s fleet covers every group size:',
      },
      {
        type: 'table',
        head: ['Group size', 'Vehicle', 'Seats'],
        rows: [
          ['2 to 3', 'Executive sedan', 'Up to 3 passengers'],
          ['4 to 6', 'Luxury SUV', 'Up to 6 passengers'],
          ['Up to 8', 'Lincoln MKT stretch limousine', 'Up to 8 passengers'],
          ['Up to 14', 'Mercedes-Benz Sprinter van or Sprinter limousine', 'Up to 14 passengers'],
          ['Up to 18', 'Escalade or Hummer stretch limousine', 'Up to 18 passengers'],
          ['Up to 24', 'Luxury mini bus', 'Up to 24 passengers'],
        ],
      },
      {
        type: 'p',
        text: 'We book by vehicle type and seats; the exact make and model is not guaranteed. See the full [fleet](/fleet).',
      },
      { type: 'h2', text: 'Book by the hour', id: 'hourly' },
      {
        type: 'p',
        text: 'A wine day is an [hourly charter](/services/hourly-charter): the car and chauffeur stay with you from first pickup to final drop-off, and you can linger at a favorite stop without rebooking. Sedans and SUVs have a three-hour minimum in the Washington area, though most wine days run well past it. Tell dispatch your pickup address, the wineries and tasting times, and your return time.',
      },
      {
        type: 'note',
        title: 'Alcohol and your purchases',
        text: 'Alcohol is not allowed in Skyline vehicles, and that includes bottles bought during the day. Ask each winery about shipping your purchases home before you visit.',
      },
      { type: 'h2', text: 'A sample day from DC', id: 'sample-day' },
      {
        type: 'ol',
        items: [
          '10:30 am: pickup in DC, Arlington or Tysons.',
          '11:30 am: first tasting near Leesburg.',
          '1:00 pm: lunch or a picnic at the second winery.',
          '3:00 pm: final tasting in the foothills, with time for the view.',
          '5:00 pm: drive back, arriving in the city around 6:00 to 6:30 pm.',
        ],
      },
      {
        type: 'p',
        text: 'Planning a birthday, bachelorette or anniversary around the day? See [private events](/events/private-events), or [request a quote](/quote) with your date, group size and wineries.',
      },
    ],
    faqs: [
      {
        q: 'How far is Virginia wine country from Washington DC?',
        a: 'Loudoun County, the closest wine region, is about 25 miles west of DC. Leesburg-area wineries are usually about an hour’s drive from downtown, depending on traffic.',
      },
      {
        q: 'How many wineries should we visit in one day?',
        a: 'Three is a comfortable number for most groups. Two leaves time for a long lunch; four is possible but rushed.',
      },
      {
        q: 'Do Loudoun wineries require reservations for groups?',
        a: 'Many do, and some limit group size or the vehicles they can take. Reserve each tasting ahead and check the winery’s group policy.',
      },
      {
        q: 'Can we drink or carry wine in the vehicle?',
        a: 'No. Alcohol is not allowed in Skyline vehicles, including bottles bought at the wineries, so ask the winery about shipping your purchases.',
      },
    ],
    related: [
      { eyebrow: 'Service', label: 'Hourly charter', href: '/services/hourly-charter' },
      { eyebrow: 'Events', label: 'Private events', href: '/events/private-events' },
      { eyebrow: 'Fleet', label: 'Executive Sprinter', href: '/fleet/executive-sprinter' },
    ],
    sources: [
      { label: 'Visit Loudoun: DC’s Wine Country', href: 'https://www.visitloudoun.org/drink/wine-country/' },
      { label: 'Willowcroft Farm Vineyards: FAQs', href: 'https://willowcroftwine.com/faqs/' },
      { label: 'Skyline Terms & Conditions', href: '/terms' },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'prom-limo-guide-dc-maryland-virginia',
    title: 'Prom transportation in the DC area: how to choose the right vehicle',
    metaTitle: 'Prom Limo Guide for DC, Maryland & Virginia',
    description:
      'Planning prom transportation in DC, Maryland or Virginia? How to pick a limo, Sprinter or party vehicle by group size, what to ask the company, and safety rules.',
    category: 'Prom & graduation',
    excerpt:
      'Stretch limo, Sprinter or mini bus? A guide for students and parents on group size, booking early, safety checks and the rules of the ride.',
    published: '2026-12-22',
    updated: '2026-12-22',
    readMinutes: 6,
    heroImage: '/heroes/limousine.webp',
    heroAlt: 'Black stretch limousine at night',
    keywords: [
      'prom limo DC',
      'prom limo Northern Virginia',
      'prom limo Maryland',
      'prom transportation',
      'graduation limo service',
    ],
    body: [
      {
        type: 'p',
        text: 'Prom season in the DC area runs from late spring into early summer, and the same Saturdays fill up across Virginia, Maryland and the District. Booking the ride early, and choosing the right vehicle for the group, takes a lot of stress out of the night for students and parents alike.',
      },
      { type: 'h2', text: 'Start with the headcount', id: 'headcount' },
      {
        type: 'p',
        text: 'Count everyone who will ride together, then pick a vehicle with a seat belt for each of them. Splitting a big group across two smaller vehicles is fine, but it means two pickup plans to coordinate.',
      },
      {
        type: 'table',
        head: ['Group size', 'Good fit', 'Why'],
        rows: [
          ['Up to 6', 'Luxury SUV', 'Simple, comfortable and easy to park at a venue'],
          ['Up to 8', 'Lincoln MKT stretch limousine', 'The classic limo feel for a smaller group'],
          ['Up to 14', 'Sprinter limousine or Sprinter van', 'Stand-up headroom, easier on dresses and photos'],
          ['Up to 18', 'Escalade or Hummer stretch limousine', 'The big arrival for a large group'],
          ['Up to 24', 'Luxury mini bus', 'Two friend groups in one vehicle'],
        ],
      },
      {
        type: 'p',
        text: 'Vehicles are booked by type and seats; a specific make and model is not guaranteed. Compare them on our [stretch limousine](/fleet/stretch-limousine) and [Executive Sprinter](/fleet/executive-sprinter) pages.',
      },
      { type: 'h2', text: 'Book early and plan the night', id: 'plan' },
      {
        type: 'ol',
        items: [
          'Book as soon as the prom date is set. Spring Saturdays are the busiest of the year for limousines.',
          'Choose one adult to be the contact with dispatch for changes and for the night itself.',
          'Write down the itinerary: pickup addresses, the photo stop, the venue, and the after-prom drop-off.',
          'Decide between a set number of hours and separate drop-off and pickup times. Hourly service keeps the vehicle with the group all night.',
          'Agree on the final drop-off point, and make sure parents know it.',
        ],
      },
      { type: 'h2', text: 'What parents should check', id: 'parents' },
      {
        type: 'p',
        text: 'Virginia DMV publishes a short guide to choosing a limousine company. Its main points apply anywhere in the region:',
      },
      {
        type: 'ul',
        items: [
          'The company is licensed for passenger service and carries passenger liability insurance. In Virginia you can check it in DMV’s Licensed Transportation Providers database.',
          'Every passenger has a working seat belt, and the vehicle fits the whole group safely.',
          'You know how the company screens its chauffeurs.',
          'The quote is itemized: hours, gratuity, tolls, parking and any extra fees. At Skyline, gratuity is at your discretion, and a standard 15% to 20% may be added to the bill.',
          'You have read the contract or terms before paying.',
        ],
      },
      {
        type: 'note',
        title: 'The rules of the ride',
        text: 'Alcohol, illegal drugs, smoking and glass containers are not allowed in any Skyline vehicle. The chauffeur may end the service, without a refund, if there is misconduct, and the renter is responsible for any damage the group causes.',
      },
      { type: 'h2', text: 'Graduation and other school events', id: 'graduation' },
      {
        type: 'p',
        text: 'The same planning works for graduation dinners, homecoming and senior trips. For larger school groups, see [group transportation](/services/group-transportation), or our [private events](/events/private-events) page for celebrations.',
      },
      {
        type: 'p',
        text: 'Skyline Worldwide Chauffeured Transportation has driven proms and graduations across DC, Maryland and Virginia, with 24/7 dispatch. Send your date, group size and itinerary for a [prom limo quote](/quote).',
      },
    ],
    faqs: [
      {
        q: 'How early should we book a prom limo?',
        a: 'As soon as the prom date is set. Spring Saturdays are the busiest days of the year for limousines across DC, Maryland and Virginia.',
      },
      {
        q: 'What size limo do we need for prom?',
        a: 'Count everyone riding together. An SUV seats up to 6, a Lincoln MKT limo up to 8, a Sprinter up to 14, an Escalade or Hummer stretch up to 18, and a mini bus up to 24.',
      },
      {
        q: 'Is alcohol allowed in a prom limo?',
        a: 'No. Alcohol, drugs, smoking and glass containers are not allowed in any Skyline vehicle, and the chauffeur may end the service if the rules are broken.',
      },
      {
        q: 'How can parents check a limo company?',
        a: 'Confirm it is licensed and insured for passenger service (Virginia DMV has a public lookup), that every seat has a seat belt, and that the quote is itemized.',
      },
    ],
    related: [
      { eyebrow: 'Fleet', label: 'Stretch limousine', href: '/fleet/stretch-limousine' },
      { eyebrow: 'Events', label: 'Private events', href: '/events/private-events' },
      { eyebrow: 'Service', label: 'Groups & charter', href: '/services/group-transportation' },
    ],
    sources: [
      { label: 'Virginia DMV: Seven steps to choosing a limo service', href: 'https://www.dmv.virginia.gov/businesses/motor-carriers/choosing-limo' },
      { label: 'Skyline Terms & Conditions', href: '/terms' },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'how-to-choose-a-corporate-car-service-washington-dc',
    title: 'How to choose a corporate car service in Washington, DC',
    metaTitle: 'Corporate Car Service in Washington DC: How to Choose',
    description:
      'What to look for in a corporate car service in Washington DC: 24/7 dispatch, flight tracking, account billing, approved bookers, a full fleet and clear policies.',
    category: 'Corporate travel',
    excerpt:
      'A checklist for travel managers and executive assistants choosing a car service for meetings, airport runs and roadshows in the capital.',
    published: '2026-12-22',
    updated: '2026-12-22',
    readMinutes: 6,
    heroImage: '/heroes/business.webp',
    heroAlt: 'Chauffeur opening the rear door for a business traveler',
    keywords: [
      'corporate car service Washington DC',
      'executive car service DC',
      'corporate transportation service',
      'black car service for business',
      'corporate chauffeur account',
    ],
    body: [
      {
        type: 'p',
        text: 'Washington runs on meetings, and meetings run on getting people to the right door on time. For a travel manager or executive assistant, the right car service is one you set up once and then stop thinking about. This checklist covers what to ask before you open an account.',
      },
      { type: 'h2', text: '1. A real dispatcher, 24 hours a day', id: 'dispatch' },
      {
        type: 'p',
        text: 'Flights land late, meetings run long and plans change at the last minute. Ask whether a person answers the phone at 2 am, and whether that person can change a booking on the spot. An app alone cannot handle a traveler whose connection was cancelled.',
      },
      { type: 'h2', text: '2. Flight tracking and clear airport rules', id: 'airports' },
      {
        type: 'p',
        text: 'Your travelers will use Reagan National, Dulles and BWI, sometimes in the same week. The service should track flights and move the pickup when they are delayed, and its grace periods and meeting points should be written down. Skyline’s, for example, are 30 minutes after landing for domestic flights and 45 minutes for international, with the chauffeur at the baggage carousel or outside customs. Not sure which airport to book? Read [Dulles, Reagan or BWI](/blog/dulles-vs-reagan-vs-bwi-which-dc-airport).',
      },
      { type: 'h2', text: '3. Account billing and approved bookers', id: 'accounts' },
      {
        type: 'p',
        text: 'A corporate account should let several assistants book for many travelers, and bill trips to the company instead of personal cards. Ask how the account is set up, who may book, and what billing terms are available. At Skyline this takes one conversation with dispatch: tell us your travelers, approved bookers and billing details. See [corporate accounts](/corporate/accounts).',
      },
      { type: 'h2', text: '4. One fleet from sedan to coach', id: 'fleet' },
      {
        type: 'p',
        text: 'A single executive needs a sedan; a leadership offsite needs a Sprinter; an annual conference needs shuttles and coaches. Using one company for all of it means one point of contact and one invoice. Skyline’s fleet runs from executive sedans (up to 3 passengers) and SUVs (up to 6) to Sprinter vans (up to 14), mini buses (up to 24) and charter buses (up to 55). See the [fleet](/fleet).',
      },
      { type: 'h2', text: '5. Hourly service for meeting days', id: 'hourly' },
      {
        type: 'p',
        text: 'A day of back-to-back meetings on the Hill, downtown and in Tysons is easier with a car kept by the hour than with separate rides. Downtown security perimeters, motorcades and road closures can add time to short trips, and a waiting chauffeur absorbs that. Sedans and SUVs have a three-hour minimum in the Washington area. See [hourly charter](/services/hourly-charter).',
      },
      { type: 'h2', text: '6. Reach beyond the Beltway', id: 'reach' },
      {
        type: 'p',
        text: 'Your teams travel. Ask whether the company can arrange cars in other cities through its network, so one call books New York or Chicago too. Skyline works with affiliates nationwide and worldwide, and also plans multi-city [roadshows](/corporate/roadshows).',
      },
      { type: 'h2', text: '7. Written policies, licensing and insurance', id: 'policies' },
      {
        type: 'ul',
        items: [
          'Cancellation, waiting time and extra-stop policies in writing.',
          'An itemized quote that shows gratuity, tolls and parking.',
          'Proof that the company is licensed for passenger service and insured.',
          'Experience in the market. Skyline has served Washington since 2000.',
        ],
      },
      {
        type: 'p',
        text: 'Read Skyline’s [Terms](/terms), then [call dispatch or request a quote](/quote) to set up your account. Our [corporate travel](/services/corporate-transportation) page has more detail.',
      },
    ],
    faqs: [
      {
        q: 'What should I look for in a corporate car service?',
        a: '24/7 live dispatch, flight tracking, account billing with approved bookers, a fleet that covers every group size, clear written policies, and proof of licensing and insurance.',
      },
      {
        q: 'How do I set up a corporate account with Skyline?',
        a: 'Call dispatch with your travelers, approved bookers and billing details, and we will set the account up with you in one conversation.',
      },
      {
        q: 'Is hourly or point-to-point service better for a day of meetings?',
        a: 'For several meetings in one day, hourly service is usually easier: the car waits for you between stops. Sedans and SUVs have a three-hour minimum in the Washington area.',
      },
    ],
    related: [
      { eyebrow: 'Service', label: 'Corporate travel', href: '/services/corporate-transportation' },
      { eyebrow: 'Corporate', label: 'Corporate accounts', href: '/corporate/accounts' },
      { eyebrow: 'Corporate', label: 'Roadshows', href: '/corporate/roadshows' },
    ],
    sources: [{ label: 'Skyline Terms & Conditions', href: '/terms' }],
  },
]

export const getPost = (slug: string) => BLOG_POSTS.find((post) => post.slug === slug)

export const formatPostDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

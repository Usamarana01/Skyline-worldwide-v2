'use client'

import { SCENES, ROUTE_IMAGES } from '@/lib/scenes'
import { ArrowUpRight } from 'lucide-react'
import { PORTAL } from '@/lib/site'
import { SiteFooter, SiteHeader } from '@/components/detail-page'
import { PRIMARY_NAV, img } from '@/lib/site'
import { ContactForm } from '@/components/contact-form'
import { Reveal, Stagger, StaggerItem, WordReveal, useHeroParallax } from '@/components/motion'


type Section = { title: string; text: string; href?: string; cta?: string; image: string }
type Action = { label: string; href: string }
type Related = { label: string; href: string; eyebrow?: string }
type PageData = {
  eyebrow: string
  title: string
  sectionTitle: string
  intro: string
  image: string
  sections: Section[]
  related?: Related[]
  /** Replaces the page's default Get a Quote button. */
  primary?: Action
  /** First hero button, if any; the hero's Get a Quote button is always shown. */
  heroAction?: Action
}

const cities = PRIMARY_NAV.find(item => item.href === '/locations')!.children

// Towns the old site had their own pages for. They are served from the nearby city pages,
// so they are listed here to show the full coverage area.
const moreTowns = {
  Virginia: ['Fairfax', 'Falls Church', 'Vienna', 'Great Falls', 'Oakton', 'Herndon', 'Sterling', 'Dulles', 'Chantilly', 'Ashburn', 'Leesburg', 'Burke', 'Woodbridge'],
  Maryland: ['Potomac', 'Gaithersburg', 'Olney', 'Laurel', 'Columbia', 'Ellicott City', 'Bowie', 'Annapolis'],
}

const pageData: Record<string, PageData> = {
  services: {
    eyebrow: 'Our services',
    title: 'Chauffeur services\nfor every trip.',
    sectionTitle: 'Choose your service',
    heroAction: { label: 'Explore services', href: '#options' },
    intro: 'From a single airport transfer to a multi-day roadshow, Skyline brings the same quiet precision to every movement.',
    image: SCENES.sedan,
    sections: [
      { title: 'Corporate travel', text: 'Make every meeting, arrival and departure feel considered. Dedicated dispatch and corporate account billing keep your team moving without friction.', href: '/services/corporate-transportation', image: SCENES.executive },
      { title: 'Airport transfers', text: 'Your chauffeur is tracking the flight before you land. Choose an inside greeting or a curbside pickup and tell us how much luggage to expect.', href: '/services/airport-transfers', image: SCENES.transfer },
      { title: 'Events & roadshows', text: 'One dispatch team for the moments where timing matters most — from executive delegations to weddings and multi-stop programs.', href: '/services/events-roadshows', image: SCENES.events },
      { title: 'Groups & charter', text: 'Passenger vans, shuttles and motor coaches coordinated around your itinerary, with experienced group transportation specialists behind the scenes.', href: '/services/group-transportation', image: SCENES.conference },
    ],
    related: [
      { eyebrow: 'Service', label: 'Point to point', href: '/services/point-to-point' },
      { eyebrow: 'Service', label: 'Hourly charter', href: '/services/hourly-charter' },
      { eyebrow: 'Service', label: 'Weddings', href: '/services/weddings' },
    ],
  },
  corporate: {
    eyebrow: 'Corporate transportation',
    title: 'Corporate travel,\ncoordinated.',
    sectionTitle: 'Business travel options',
    heroAction: { label: 'Explore corporate options', href: '#options' },
    intro: 'Arrange airport pickups, meeting transfers and multi-city trips through one corporate travel desk.',
    image: SCENES.corporate,
    sections: [
      { title: 'Corporate accounts', text: 'Authorized bookers and account billing for organizations that travel often.', href: '/corporate/accounts', image: SCENES.accounts },
      { title: 'Roadshows', text: 'One itinerary, many cities and a transportation plan that stays in step with the program.', href: '/corporate/roadshows', image: SCENES.roadshow },
      { title: 'Government & delegations', text: 'Discreet service for officials, agencies and visiting delegations.', href: '/corporate/government', image: SCENES.government },
      { title: 'Meetings & events', text: 'Executive meetings, conferences and hosted programs, coordinated by people who know the account.', href: '/corporate/meeting-events', image: SCENES.meeting },
    ],
    related: [
      { eyebrow: 'Service', label: 'Corporate transportation', href: '/services/corporate-transportation' },
      { eyebrow: 'Events', label: 'Conferences', href: '/events/conferences' },
      { eyebrow: 'Fleet', label: 'Executive Sprinter', href: '/fleet/executive-sprinter' },
    ],
  },
  contact: {
    eyebrow: 'Contact dispatch',
    title: 'Talk to\ndispatch.',
    sectionTitle: 'How can we help?',
    heroAction: { label: 'Send a message', href: '#message' },
    intro: 'Tell us where you are going and when. Our dispatch team will take it from there.',
    image: SCENES.contact,
    sections: [
      { title: 'Call dispatch', image: SCENES.dispatch, href: 'tel:+18667873318', text: 'Reach a real person around the clock at (866) 787-3318 or (202) 964-2112.' },
      { title: 'Request a quote', image: SCENES.quote, text: 'Share your itinerary and we will return a custom quote for your travel.' },
      { title: 'Corporate accounts', text: 'For recurring travel, roadshows and team movement, ask about a private transportation desk.', href: '/corporate/accounts', image: SCENES.accounts },
      { title: 'Client login', text: 'Existing clients can access their account and upcoming reservations.', href: '/client-login', image: SCENES.privacy },
    ],
    related: [
      { eyebrow: 'Service', label: 'Corporate travel desk', href: '/corporate' },
      { eyebrow: 'Airports', label: 'Airport meet & greet', href: '/airports/airport-meet-and-greet' },
      { eyebrow: 'Fleet', label: 'Explore the full fleet', href: '/fleet' },
    ],
  },
  about: {
    eyebrow: 'About Skyline',
    title: 'Chauffeuring the capital\nsince 2000.',
    sectionTitle: 'Our chauffeurs and dispatch team',
    intro: 'Our chauffeurs and dispatch team coordinate private rides across Washington, DC, Maryland and Virginia.',
    image: SCENES.about,
    sections: [
      { title: 'Built in the capital', text: 'We know the roads, the hotels, the venues and the rhythm of Washington, Maryland and Virginia.', image: SCENES.washington },
      { title: 'Human dispatch, always', text: 'Technology helps us move quickly. Experienced people make the right calls when plans change.', image: SCENES.contact },
      { title: 'A wider network', text: 'When your itinerary takes you beyond the region, our affiliate network can arrange chauffeured service in other US cities.', image: SCENES.arrivals },
      { title: 'Ready when you are', text: 'Day or night, a real person is available to help with the next move.', image: SCENES.hourly },
    ],
    related: [
      { eyebrow: 'Services', label: 'Executive transportation', href: '/services/corporate-transportation' },
      { eyebrow: 'Fleet', label: 'View our luxury fleet', href: '/fleet' },
      { eyebrow: 'Coverage', label: 'Service areas & hubs', href: '/locations' },
    ],
  },
  locations: {
    eyebrow: 'Service areas',
    title: 'Washington, DC\nand across the USA.',
    sectionTitle: 'Explore our service areas',
    heroAction: { label: 'Explore service areas', href: '#options' },
    intro: 'Explore our home region or ask dispatch to coordinate travel in other US cities through our affiliate network.',
    image: SCENES.arlington,
    sections: [
      { title: 'Washington, DC', text: 'Executive transportation across downtown, Georgetown, Capitol Hill, Dupont Circle and every meeting in between.', href: '/locations/washington-dc', image: SCENES.washington },
      { title: 'Arlington & Alexandria', text: 'Dedicated coverage for Rosslyn, Clarendon, Crystal City, Old Town and the DCA corridor.', href: '/locations/arlington-va', image: SCENES.alexandria },
      { title: 'Tysons, Reston & McLean', text: 'Northern Virginia’s business corridor, minutes from Dulles International.', href: '/locations/tysons-va', image: SCENES.tysons },
      { title: 'Bethesda, Rockville & Baltimore', text: 'Reliable Maryland service from the DC line out to the Inner Harbor and BWI.', href: '/locations/bethesda-md', image: SCENES.baltimore },
      { title: 'Across the USA', text: 'Share your cities, stops and travel dates so we can check local availability and pricing.', href: '/quote', image: SCENES.roadshow },
    ],
    related: [
      { eyebrow: 'Location', label: 'Silver Spring, MD', href: '/locations/silver-spring-md' },
      { eyebrow: 'Location', label: 'Springfield, VA', href: '/locations/springfield-va' },
      { eyebrow: 'Location', label: 'Chevy Chase, MD', href: '/locations/chevy-chase-md' },
    ],
  },
  'client-login': {
    eyebrow: 'Client portal',
    title: 'Your travel desk,\nwherever you are.',
    sectionTitle: 'Your account',
    heroAction: { label: 'Client login', href: PORTAL.login },
    intro: 'Sign in to book a ride and manage your reservations through the Skyline client portal.',
    image: SCENES.accounts,
    primary: { label: 'Client login', href: PORTAL.login },
    sections: [
      { title: 'Client login', text: 'Already have an account? Sign in to view and manage your reservations.', href: PORTAL.login, cta: 'Sign in', image: SCENES.privacy },
      { title: 'New reservation', text: 'Book your ride online with your pickup, drop-off, date and vehicle.', href: PORTAL.newReservation, cta: 'Book online', image: SCENES.schedule },
      { title: 'Create account', text: 'New to Skyline? Create an account to book online and keep your details on file.', href: PORTAL.createAccount, cta: 'Create account', image: SCENES.quote },
      { title: 'Need help?', text: 'Call dispatch around the clock and we will help with your account or booking.', href: 'tel:+18667873318', image: SCENES.contact },
    ],
    related: [
      { eyebrow: 'Booking', label: 'Get a Quote', href: '/quote' },
      { eyebrow: 'Corporate', label: 'Open a corporate account', href: '/corporate/accounts' },
      { eyebrow: 'Support', label: 'Contact dispatch', href: '/contact' },
    ],
  },
  events: {
    eyebrow: 'Event transportation',
    title: 'Weddings, conferences\nand private events.',
    sectionTitle: 'Choose your occasion',
    heroAction: { label: 'Explore occasions', href: '#options' },
    intro: 'A transportation plan as considered as the celebration itself, from the first guest to the final departure.',
    image: SCENES.events,
    sections: [
      { title: 'Weddings', text: 'Keep the couple, wedding party and guests comfortable and on time between hotels, ceremony, reception and after-party.', href: '/events/weddings', image: SCENES.wedding },
      { title: 'Galas & black-tie', text: 'Red-carpet arrivals timed to the minute, with sedans and limousines presented to match the occasion.', href: '/events/galas', image: SCENES.gala },
      { title: 'Conferences', text: 'Attendee shuttles, airport batching and venue loops planned with 24/7 dispatch.', href: '/events/conferences', image: SCENES.conference },
      { title: 'Private events', text: 'Birthdays, anniversaries, wine tours and nights out, booked by the hour with room to roam.', href: '/events/private-events', image: SCENES.private },
    ],
    related: [
      { eyebrow: 'Fleet', label: 'Stretch limousine', href: '/fleet/stretch-limousine' },
      { eyebrow: 'Service', label: 'Events & roadshows', href: '/services/events-roadshows' },
      { eyebrow: 'Fleet', label: 'Motor coach', href: '/fleet/motor-coach' },
    ],
  },
}

export function SkylinePage({ page }: { page: keyof typeof pageData }) {
  useHeroParallax()
  const data = pageData[page]
  const titleLines = data.title.split('\n')
  return (
    <div className="inner-page">
      <SiteHeader />
      <main>
        <section className="inner-hero">
          <div className="inner-hero-image" style={{ backgroundImage: `url(${img(data.image, 2200)})` }} role="img" aria-label={data.eyebrow} />
          <div className="inner-hero-scrim" />
          <div className="inner-hero-content">
            <Reveal delay={0.05}><p className="eyebrow light">{data.eyebrow}</p></Reveal>
            <h1>
              {titleLines.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  <WordReveal text={line} italic={i > 0} delay={0.12 + i * 0.18} />
                </span>
              ))}
            </h1>
            <Reveal delay={0.35}><p>{data.intro}</p></Reveal>
            <Reveal delay={0.5}>
              <div className="fleet-hero-quick-actions">
                {data.heroAction && (
                  <a className="hero-quote-btn" href={data.heroAction.href}>
                    <span className="quote-btn-sheen" aria-hidden="true" />
                    <span className="quote-btn-text">{data.heroAction.label}</span>
                    <ArrowUpRight size={16} className="quote-btn-icon" aria-hidden="true" />
                  </a>
                )}
                <a className="hero-secondary-btn" href="/quote">
                  <span>Get a Quote</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="inner-content section-pad" id="options">
          <Reveal>
            <p className="eyebrow">The Skyline approach</p>
            <div className="inner-intro">
              <h2>{data.sectionTitle}</h2>
              <a href={data.primary?.href ?? '/quote'} className="outline-button">
                {data.primary?.label ?? 'Get a Quote'} <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>
          <Stagger className="inner-grid" gap={0.09}>
            {data.sections.map((item, index) => (
              <StaggerItem className="inner-card" key={item.title}>
                <div className="inner-card-media">
                  <div style={{ backgroundImage: `url(${img(item.image, 900)})` }} aria-hidden="true" />
                  <span className="inner-card-num">0{index + 1}</span>
                </div>
                <div className="inner-card-body">
                  <h3>{page === 'corporate' ? <a href={item.href}>{item.title}</a> : item.title}</h3>
                  <p>{item.text}</p>
                  <a href={page === 'corporate' ? '/quote' : item.href ?? '/quote'} className="text-link">
                    {item.cta ?? (page === 'corporate' || !item.href || item.href === '/quote' ? 'Get a Quote' : item.href.startsWith('tel:') ? 'Call dispatch' : 'Explore')} <ArrowUpRight size={15} />
                  </a>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          {page === 'locations' && (
            <>
              <nav className="city-directory" aria-label="All city pages">
                {cities.map(([name, slug]) => <a key={slug} href={slug}>{name}</a>)}
              </nav>
              <Reveal>
                <div className="coverage-more">
                  <h3>Also serving across Virginia and Maryland</h3>
                  {Object.entries(moreTowns).map(([state, towns]) => (
                    <p key={state}><strong>{state}:</strong> {towns.join(' · ')}</p>
                  ))}
                </div>
              </Reveal>
            </>
          )}
        </section>

        {page === 'locations' && (
          <section className="nationwide-section section-pad" id="nationwide">
            <Reveal>
              <p className="eyebrow">Beyond the capital</p>
              <div className="inner-intro">
                <h2>Chauffeured service <em>across the US.</em></h2>
                <a href="/quote" className="outline-button">
                  Plan a trip outside DC <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="nationwide-copy">
                <p>
                  Washington DC, Northern Virginia and Maryland are home, but our clients travel everywhere. Through our
                  nationwide and global affiliate network, Skyline arranges chauffeured transportation in other US cities and abroad:
                  airport transfers, hourly service, corporate roadshows and group travel.
                </p>
                <p>
                  Send dispatch your cities, stops and travel dates and we will confirm availability and pricing. Long-distance and
                  out-of-state trips from the DC area are available too. Dispatch answers 24/7.
                </p>
              </div>
            </Reveal>
          </section>
        )}

        {page === 'contact' && (
          <section className="reservation-section section-pad contact-form-section" id="message">
            <Reveal>
              <p className="eyebrow">Send a message</p>
              <h2 className="contact-form-title">Write to dispatch.</h2>
            </Reveal>
            <ContactForm />
          </section>
        )}

        {data.related && data.related.length > 0 && (
          <section className="related-section section-pad">
            <Reveal>
              <p className="eyebrow">Continue exploring</p>
              <div className="related-grid">
                {data.related.map((r) => (
                  <a className="related-card" href={r.href} key={r.href}>
                  <div className="related-scene" aria-hidden="true" style={{ backgroundImage: `url(${ROUTE_IMAGES[r.href]})` }} />
                    {r.eyebrow && <p className="eyebrow">{r.eyebrow}</p>}
                    <span>{r.label}</span>
                    <ArrowUpRight size={18} />
                  </a>
                ))}
              </div>
            </Reveal>
          </section>
        )}

        <section className="inner-cta section-pad">
          <Reveal>
            <p className="eyebrow light">Available around the clock</p>
            <h2>
              Make the next move
              <br />
              <em>the easy one.</em>
            </h2>
            <div className="closing-actions">
              <a className="nav-button" href={data.primary?.href ?? '/quote'}>
                {data.primary?.label ?? 'Get a Quote'} <ArrowUpRight size={16} />
              </a>
              <a className="outline-button" href="tel:+18667873318">
                Call dispatch (866) 787-3318
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

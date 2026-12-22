'use client'

import { SCENES, ROUTE_IMAGES } from '@/lib/scenes'
import { useState, useEffect, useRef } from 'react'
import {
  ArrowUpRight,
  Briefcase,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Luggage,
  Minus,
  Phone,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Wifi,
} from 'lucide-react'
import { BUSINESS, img } from '@/lib/site'
import { SiteFooter, SiteHeader } from '@/components/detail-page'
import { Reveal, Stagger, StaggerItem, WordReveal, useHeroParallax } from '@/components/motion'

// ==========================================================================
// Shared vehicle catalog
// ==========================================================================
import { FLEET_VEHICLES } from '@/lib/fleet'

export const FLEET_CATEGORIES = [
  {
    id: 'sedan' as const,
    num: '01',
    title: 'Executive sedan',
    count: 3,
    description:
      'A refined, discreet cabin for up to three passengers. Ideal for airport transfers, executive travel and point-to-point service.',
    image: SCENES.sedan,
  },
  {
    id: 'suv' as const,
    num: '02',
    title: 'Luxury SUV',
    count: 4,
    description:
      'Additional space for passengers and luggage, without giving up the calm, composed experience Skyline is known for.',
    image: SCENES.suv,
  },
  {
    id: 'limo' as const,
    num: '03',
    title: 'Stretch limousine',
    count: 3,
    description:
      'For weddings, celebrations and milestone evenings — elegant presentation with room for the whole party.',
    image: SCENES.limousine,
  },
  {
    id: 'sprinter' as const,
    num: '04',
    title: 'Vans & buses',
    count: 5,
    description:
      'Compare 14-passenger vans, minibuses, shuttles and charter coaches for groups of up to 56.',
    image: SCENES.motorcoach,
  },
]

export const FLEET_FAQS = [
  {
    q: 'How do I choose between an Executive Sedan and a Luxury SUV?',
    a: 'For one or two passengers traveling with standard carry-on bags, our executive sedans (Mercedes S-Class, Cadillac CT5, Lincoln Continental) offer ideal quiet refinement. If you have 3 to 6 passengers, extensive luggage, or prefer higher ground clearance and commanding sightlines, choose our luxury SUVs (Cadillac Escalade, Chevy Suburban, GMC Yukon Denali).',
  },
  {
    q: 'Can we book multiple vehicles for a corporate delegation or wedding?',
    a: 'Yes. Our 24/7 dispatch desk routinely batches combinations of sedans, SUVs, 14-passenger vans and 56-passenger motor coaches for major summits, embassy visits, and wedding parties. A single coordinator oversees the entire manifest.',
  },
]

export function FleetPageView() {
  useHeroParallax()
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'sedan' | 'suv' | 'limo' | 'sprinter'>('all')
  const [faqOpen, setFaqOpen] = useState<number | null>(0)
  const showcaseRef = useRef<HTMLElement>(null)

  // Listen for hash changes if any
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '')
      if (['sedan', 'suv', 'limo', 'sprinter'].includes(hash)) {
        setSelectedCategory(hash as any)
      }
    }
  }, [])

  const handleSelectCategory = (catId: 'all' | 'sedan' | 'suv' | 'limo' | 'sprinter') => {
    setSelectedCategory(catId)
    if (showcaseRef.current) {
      showcaseRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const filteredVehicles =
    selectedCategory === 'all'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.categoryId === selectedCategory)

  return (
    <div className="inner-page fleet-page-root">
      <SiteHeader />

      <main>
        {/* ==================================================================
            TILE 01: HERO BANNER (OBSIDIAN BLACK — 100% VIEWPORT AT 90% ZOOM)
            ================================================================== */}
        <section className="inner-hero" id="top">
          <div
            className="inner-hero-image"
            style={{ backgroundImage: `url(${img(SCENES.roadshow, 2200)})` }}
            role="img"
            aria-label="Skyline Worldwide luxury fleet"
          />
          <div className="inner-hero-scrim" />
          <div className="inner-hero-content">
            <Reveal>
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                <span className="crumb">
                  <a href="/">Home</a>
                </span>
                <ChevronRight size={12} aria-hidden="true" />
                <span className="crumb">
                  <span aria-current="page">The Fleet</span>
                </span>
              </nav>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="eyebrow light">The Skyline Worldwide Fleet</p>
            </Reveal>

            <h1>
              <WordReveal text="The right vehicle" delay={0.12} />
              <br />
              <WordReveal text="for the moment." italic delay={0.32} />
            </h1>

            <Reveal delay={0.4}>
              <p>
                Quiet cabins, meticulous pre-assignment detailing, and room to move. Choose a vehicle class
                below to inspect all chauffeured sedans, SUVs, stretch limousines, and executive coaches.
              </p>
            </Reveal>

            <Reveal delay={0.55}>
              <div className="fleet-hero-quick-actions">
                <button
                  type="button"
                  onClick={() => handleSelectCategory('all')}
                  className="hero-quote-btn"
                  aria-label="Browse full vehicle fleet"
                >
                  <span className="quote-btn-sheen" aria-hidden="true" />
                  <span className="quote-btn-text">Browse Full Fleet ({FLEET_VEHICLES.length})</span>
                  <ArrowUpRight size={16} className="quote-btn-icon" aria-hidden="true" />
                </button>

                <a className="hero-secondary-btn" href="/quote" aria-label="Get a Quote">
                  <span>Get a Quote</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================================================================
            TILE 02: CATEGORY SELECTOR (WARM LUXURY BEIGE — AS GIVEN IN SS)
            ================================================================== */}
        <section className="inner-content section-pad fleet-category-selector-section" id="categories">
          <Reveal>
            <p className="eyebrow">Vehicle Categories</p>
            <div className="inner-intro">
              <h2>
                Precision matched
                <br />
                <em>to every itinerary.</em>
              </h2>
              <div className="category-hint-pill">
                <Sparkles size={14} />
                <span>Select a category to compare vehicles</span>
              </div>
            </div>
          </Reveal>

          {/* 4 CATEGORY CARDS FROM THE SCREENSHOT */}
          <Stagger className="fleet-category-cards-grid" gap={0.09}>
            {FLEET_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id
              return (
                <StaggerItem key={cat.id}>
                  <div
                    className={`fleet-cat-card ${isSelected ? 'active-card' : ''}`}
                    data-category={cat.id}
                    onClick={() => handleSelectCategory(cat.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Filter by ${cat.title} (${cat.count} vehicles)`}
                    onKeyDown={(e: React.KeyboardEvent) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleSelectCategory(cat.id)
                      }
                    }}
                  >
                    <div className="fleet-cat-media">
                      <div
                        className="fleet-cat-img"
                        style={{ backgroundImage: `url(${cat.image})` }}
                        role="img"
                        aria-label={cat.title}
                      />
                      <span className="fleet-cat-num">{cat.num}</span>
                      <span className="fleet-cat-badge">{cat.count} Vehicles</span>
                    </div>

                    <div className="fleet-cat-body">
                      <h3>{cat.title}</h3>
                      <p>{cat.description}</p>
                      <div className="fleet-cat-action">
                        <span className="fleet-cat-explore-link">
                          {isSelected ? 'Currently Viewing' : 'Explore'} <ArrowUpRight size={15} />
                        </span>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              )
            })}
          </Stagger>
        </section>

        {/* ==================================================================
            TILE 03: INTERACTIVE VEHICLE SHOWCASE (OBSIDIAN BLACK TILE)
            ================================================================== */}
        <section className="fleet-vehicles-section section-pad" ref={showcaseRef} id="fleet-vehicles">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow light">The Fleet Showcase</p>
              <h2>
                Compare <em>vehicles.</em>
              </h2>
            </div>

            <div className="showcase-counter-badge">
              <span>Showing {filteredVehicles.length} of {FLEET_VEHICLES.length} Vehicles</span>
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => handleSelectCategory('all')}
                  className="reset-filter-btn"
                  aria-label="Show all vehicles"
                >
                  <RotateCcw size={12} /> Show All
                </button>
              )}
            </div>
          </Reveal>

          <p className="fleet-note">Images illustrate vehicle classes. Dispatch confirms the model, seating and luggage space for your trip.</p>

          {/* CATEGORY TABS / PILLS FILTER */}
          <Reveal delay={0.08}>
            <div className="fleet-tabs" role="tablist" aria-label="Filter fleet by category">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                className={`fleet-tab-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Vehicles ({FLEET_VEHICLES.length})
              </button>
              {FLEET_CATEGORIES.map((cat) => (
                <button
                  type="button"
                  role="tab"
                  key={cat.id}
                  aria-selected={selectedCategory === cat.id}
                  className={`fleet-tab-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.title} ({cat.count})
                </button>
              ))}
            </div>
          </Reveal>

          {[false, true].map(group => {
            const vehicles = filteredVehicles.filter(car => (car.categoryId === 'sprinter') === group)
            if (!vehicles.length) return null
            return (
              <div key={String(group)} className="fleet-collection">
              {group && <h2>Group Transportation &amp; Charter Buses</h2>}
              <div className="fleet-grid">
                {vehicles.map((car) => (
                  <article className="fleet-card" key={car.id}>
                    <div
                      className="fleet-image"
                      style={{ backgroundImage: `url(${car.image})` }}
                      role="img"
                      aria-label={car.name}
                    >
                      <span className="fleet-card-number">
                        {String(FLEET_VEHICLES.indexOf(car) + 1).padStart(2, '0')}
                      </span>
                      <span className="fleet-category-pill">{car.categoryLabel}</span>
                    </div>

                    <div className="fleet-info">
                      <p className="eyebrow">{car.subtitle}</p>
                      <h3>{car.name}</h3>
                      <p className="fleet-detail-text">{car.description}</p>

                      {/* Highlights list */}
                      <div className="fleet-amenity-tags" aria-label="Vehicle amenities">
                        {car.highlights.slice(0, 3).map((h) => (
                          <span className="amenity-tag" key={h}>
                            <Check size={11} /> {h}
                          </span>
                        ))}
                      </div>

                      <div className="fleet-meta">
                        <span title="Passenger Capacity">
                          <UsersRound size={15} /> {car.passengers === 'Ask' ? 'Seats on request' : car.passengers + ' passengers'}
                        </span>
                        <span title="Luggage Capacity">
                          <Luggage size={15} /> {car.luggage === 'Ask' ? 'Bags on request' : car.luggage + ' bags'}
                        </span>
                        <span title="Discreet Protocol">
                          <ShieldCheck size={15} /> Vetted
                        </span>
                      </div>

                      <div className="fleet-actions">
                        <a
                          className="fleet-reserve-link"
                          href={`/quote?vehicle=${encodeURIComponent(car.name)}`}
                          aria-label={`Get a Quote for ${car.name}`}
                        >
                          Get a Quote <ArrowUpRight size={13} />
                        </a>
                        <a
                          className="fleet-details-link"
                          href={car.detailHref}
                          aria-label={`Vehicle specifications for ${car.name}`}
                        >
                          Class Details
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              </div>
            )
          })}
        </section>

        {/* ==================================================================
            TILE 04: FLEET STANDARDS & FAQS (WARM LUXURY BEIGE TILE)
            ================================================================== */}
        <section className="faq-section section-pad" id="standards">
          <Reveal className="faq-head">
            <p className="eyebrow">The Skyline Assurance</p>
            <h2>
              Considered service.
              <br />
              <em>Every journey.</em>
            </h2>
            <div className="fleet-standards-list">
              <div className="standard-item">
                <ShieldCheck size={18} className="standard-icon" />
                <div>
                  <strong>Meticulous Pre-Trip Detailing</strong>
                  <p>Every interior is sanitized, inspected, and restocked before assignment.</p>
                </div>
              </div>
              <div className="standard-item">
                <Clock size={18} className="standard-icon" />
                <div>
                  <strong>Real-Time Flight Tracking</strong>
                  <p>Dispatch monitors your aircraft wheels-down time to adjust for variances automatically.</p>
                </div>
              </div>
              <div className="standard-item">
                <Sparkles size={18} className="standard-icon" />
                <div>
                  <strong>Uniformed, Vetted Chauffeurs</strong>
                  <p>Background-checked, confidentiality-bound, and trained in executive road protocol.</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="faq-list">
              {FLEET_FAQS.map((f, i) => {
                const isOpen = faqOpen === i
                return (
                  <div className={`faq-item ${isOpen ? 'open' : ''}`} key={f.q}>
                    <button
                      type="button"
                      className="faq-q"
                      onClick={() => setFaqOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                    >
                      <span>{f.q}</span>
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </button>
                    {isOpen && <p className="faq-a">{f.a}</p>}
                  </div>
                )
              })}
            </div>
          </Reveal>
        </section>

        {/* ==================================================================
            TILE 05: CONTINUE EXPLORING (OBSIDIAN BLACK TILE)
            ================================================================== */}
        <section className="related-section section-pad">
          <Reveal>
            <p className="eyebrow">Continue Exploring</p>
            <div className="related-grid">
              <a className="related-card" href="/services/corporate-transportation">
                  <div className="related-scene" aria-hidden="true" style={{ backgroundImage: `url(${ROUTE_IMAGES['/services/corporate-transportation']})` }} />
                <p className="eyebrow">Services</p>
                <span>Corporate travel desk</span>
                <ArrowUpRight size={18} />
              </a>
              <a className="related-card" href="/services/airport-transfers">
                  <div className="related-scene" aria-hidden="true" style={{ backgroundImage: `url(${ROUTE_IMAGES['/services/airport-transfers']})` }} />
                <p className="eyebrow">Services</p>
                <span>Airport meet &amp; greet</span>
                <ArrowUpRight size={18} />
              </a>
              <a className="related-card" href="/events/weddings">
                  <div className="related-scene" aria-hidden="true" style={{ backgroundImage: `url(${ROUTE_IMAGES['/events/weddings']})` }} />
                <p className="eyebrow">Events</p>
                <span>Weddings &amp; galas</span>
                <ArrowUpRight size={18} />
              </a>
            </div>
          </Reveal>
        </section>

        {/* ==================================================================
            TILE 06: AVAILABLE AROUND THE CLOCK CTA (WARM LUXURY BEIGE TILE)
            ================================================================== */}
        <section className="inner-cta section-pad">
          <Reveal>
            <p className="eyebrow">Available Around The Clock</p>
            <h2>
              Make the next move
              <br />
              <em>the easy one.</em>
            </h2>
            <p className="cta-text">
              Send your itinerary and passenger count for a custom quote.
            </p>
            <div className="closing-actions">
              <a className="nav-button" href="/quote">
                Get a Quote <ArrowUpRight size={16} />
              </a>
              <a className="outline-button" href={BUSINESS.phonePrimaryHref}>
                Call dispatch {BUSINESS.phonePrimary}
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ==================================================================
          TILE 07: FOOTER (OBSIDIAN BLACK TILE)
          ================================================================== */}
      <SiteFooter />
    </div>
  )
}

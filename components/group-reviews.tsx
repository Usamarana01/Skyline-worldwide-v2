type GroupReview = {
  service: 'Charter bus' | 'Group transportation' | 'Corporate event' | 'Conference' | 'Wedding' | 'Shuttle service'
  quote: string
  byline: string
}

// Add only customer-approved wording, attribution and service categories.
const approvedReviews: GroupReview[] = []

export function GroupReviews() {
  return (
    <section id="testimonials" className="testimonial-section section-pad" aria-labelledby="group-reviews">
      <p className="eyebrow">Customer reviews</p>
      <h2 id="group-reviews">Group Transportation &amp; Charter Buses</h2>
      {approvedReviews.length === 0 && <p>No reviews have been published for these services yet.</p>}
      {approvedReviews.map(review => (
        <figure key={review.quote}>
          <blockquote>{review.quote}</blockquote>
          <figcaption>{review.byline} · {review.service}</figcaption>
        </figure>
      ))}
    </section>
  )
}

const LOGO_WIDTH = 903
const LOGO_HEIGHT = 481

type BrandLogoProps = {
  /** Which background the logo sits on. "auto" shows the version that matches the header's theme. */
  tone: 'dark' | 'light' | 'auto'
  className?: string
}

/** Skyline's primary logo: SKYLINE and WORLDWIDE TRANSPORTATION over the ring mark. */
export function BrandLogo({ tone, className = '' }: BrandLogoProps) {
  const img = (variant: 'dark' | 'light') => (
    <img
      key={variant}
      className={`brand-logo brand-logo-${variant}`}
      src={`/brand/skyline-primary-on-${variant}.svg`}
      alt="Skyline Worldwide Transportation"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      decoding="async"
    />
  )
  return (
    <span className={`brand-logo-wrap ${className}`.trim()}>
      {tone === 'auto' ? [img('dark'), img('light')] : img(tone)}
    </span>
  )
}

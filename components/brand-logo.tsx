const LOGO_WIDTH = 1024
const LOGO_HEIGHT = 298

type BrandLogoProps = {
  /** Which background the logo sits on. "auto" shows the version that matches the header's theme. */
  tone: 'dark' | 'light' | 'auto'
  className?: string
}

/** Skyline's horizontal logo: ring mark, SKYLINE, WORLDWIDE TRANSPORTATION. */
export function BrandLogo({ tone, className = '' }: BrandLogoProps) {
  const img = (variant: 'dark' | 'light') => (
    <img
      key={variant}
      className={`brand-logo brand-logo-${variant}`}
      src={`/brand/skyline-horizontal-on-${variant}.svg`}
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

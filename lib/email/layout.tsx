import type { CSSProperties, ReactNode } from 'react'
import { BUSINESS } from '@/lib/site'

// Table-based, inline-styled building blocks so the emails render the same in
// Gmail, Outlook and Apple Mail. Colors follow the site: obsidian, beige and cognac.
export const COLOR = {
  obsidian: '#090B0D',
  ivory: '#F5F2EB',
  page: '#F6F1E7',
  card: '#FFFFFF',
  tint: '#FAF6EE',
  ink: '#12100E',
  secondary: '#565048',
  muted: '#888075',
  cognac: '#997D5A',
  line: '#EAE1D2',
}

const SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif"
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

const table = { borderCollapse: 'collapse', width: '100%' } as const satisfies CSSProperties

type LayoutProps = {
  preview: string
  eyebrow: string
  title: string
  // Who reads it: the customer copy gets the "why you got this" line in the footer.
  audience: 'dispatch' | 'customer'
  children: ReactNode
}

export function EmailLayout({ preview, eyebrow, title, audience, children }: LayoutProps) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="Content-Type" content="text/html; charset=UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
        <title>{title}</title>
      </head>
      <body style={{ margin: 0, padding: 0, backgroundColor: COLOR.page, fontFamily: SANS, color: COLOR.ink }}>
        <div style={{ display: 'none', maxHeight: 0, overflow: 'hidden', opacity: 0 }}>{preview}</div>
        <table role="presentation" cellPadding={0} cellSpacing={0} style={{ ...table, backgroundColor: COLOR.page }}>
          <tbody>
            <tr>
              <td align="center" style={{ padding: '32px 12px' }}>
                <table role="presentation" cellPadding={0} cellSpacing={0} style={{ ...table, maxWidth: 600 }}>
                  <tbody>
                    <tr>
                      <td style={{ backgroundColor: COLOR.obsidian, padding: '28px 36px 24px' }}>
                        <div style={{ fontFamily: SERIF, fontSize: 26, letterSpacing: '0.32em', color: COLOR.ivory, lineHeight: 1 }}>SKYLINE</div>
                        <div style={{ fontSize: 9, letterSpacing: '0.34em', color: COLOR.cognac, marginTop: 8, fontWeight: 600 }}>WORLDWIDE TRANSPORTATION</div>
                      </td>
                    </tr>
                    <tr>
                      <td style={{ backgroundColor: COLOR.cognac, height: 3, lineHeight: '3px', fontSize: 0 }}>&nbsp;</td>
                    </tr>
                    <tr>
                      <td style={{ backgroundColor: COLOR.card, padding: '36px 36px 32px' }}>
                        <Eyebrow>{eyebrow}</Eyebrow>
                        <h1 style={{ fontFamily: SERIF, fontWeight: 500, fontSize: 32, lineHeight: 1.15, margin: '8px 0 20px', color: COLOR.ink }}>{title}</h1>
                        {children}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ backgroundColor: COLOR.obsidian, padding: '24px 36px', fontSize: 12, lineHeight: 1.7, color: '#A8A49C' }}>
                        <div style={{ color: COLOR.ivory, fontWeight: 600, marginBottom: 4 }}>{BUSINESS.name}</div>
                        <div>
                          24/7 dispatch{' '}
                          <a href={BUSINESS.phonePrimaryHref} style={{ color: COLOR.ivory, textDecoration: 'none' }}>{BUSINESS.phonePrimary}</a>
                          {' · '}
                          <a href={BUSINESS.phoneLocalHref} style={{ color: COLOR.ivory, textDecoration: 'none' }}>{BUSINESS.phoneLocal}</a>
                        </div>
                        <div>
                          <a href={BUSINESS.emailHref} style={{ color: COLOR.ivory, textDecoration: 'none' }}>{BUSINESS.email}</a>
                        </div>
                        <div>{BUSINESS.address}</div>
                        {audience === 'customer' && (
                          <div style={{ marginTop: 12, color: '#726E67' }}>
                            You received this email because this address was entered on a form at skylineworldwidetrans.com.
                          </div>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </html>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: COLOR.cognac, fontWeight: 600 }}>
      {children}
    </div>
  )
}

export function Paragraph({ children }: { children: ReactNode }) {
  return <p style={{ fontSize: 15, lineHeight: 1.65, color: COLOR.secondary, margin: '0 0 16px' }}>{children}</p>
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: COLOR.muted, fontWeight: 600, margin: '28px 0 6px' }}>
      {children}
    </h2>
  )
}

// A reference number (or similar) in a framed box.
export function Highlight({ label, value, aside }: { label: string; value: string; aside?: string }) {
  return (
    <table role="presentation" cellPadding={0} cellSpacing={0} style={{ ...table, margin: '4px 0 8px' }}>
      <tbody>
        <tr>
          <td style={{ border: `1px solid ${COLOR.cognac}`, backgroundColor: COLOR.tint, padding: '14px 18px' }}>
            <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: COLOR.muted, fontWeight: 600 }}>{label}</div>
            <div style={{ fontFamily: 'Menlo, Consolas, monospace', fontSize: 18, letterSpacing: '0.06em', color: COLOR.ink, marginTop: 4 }}>{value}</div>
            {aside && <div style={{ fontSize: 12, color: COLOR.muted, marginTop: 4 }}>{aside}</div>}
          </td>
        </tr>
      </tbody>
    </table>
  )
}

export type Row = { label: string; value?: string; href?: string }

// Label/value rows. Rows with no value are left out, so optional fields never show blank.
export function Details({ rows }: { rows: Row[] }) {
  const shown = rows.filter((r) => r.value && r.value.trim())
  if (!shown.length) return null
  return (
    <table role="presentation" cellPadding={0} cellSpacing={0} style={table}>
      <tbody>
        {shown.map((r) => (
          <tr key={r.label}>
            <td
              valign="top"
              style={{ width: '36%', padding: '11px 12px 11px 0', borderBottom: `1px solid ${COLOR.line}`, fontSize: 12, color: COLOR.muted, letterSpacing: '0.04em' }}
            >
              {r.label}
            </td>
            <td valign="top" style={{ padding: '11px 0', borderBottom: `1px solid ${COLOR.line}`, fontSize: 15, color: COLOR.ink, lineHeight: 1.5, wordBreak: 'break-word' }}>
              {r.href ? (
                <a href={r.href} style={{ color: COLOR.ink, textDecoration: 'underline', textDecorationColor: COLOR.cognac }}>{r.value}</a>
              ) : (
                r.value
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

// Free text typed by the customer, with their line breaks kept.
export function Note({ text }: { text?: string }) {
  if (!text?.trim()) return null
  return (
    <div style={{ backgroundColor: COLOR.tint, borderLeft: `3px solid ${COLOR.cognac}`, padding: '14px 18px', fontSize: 15, lineHeight: 1.6, color: COLOR.ink, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
      {text}
    </div>
  )
}

export function Steps({ items }: { items: string[] }) {
  return (
    <table role="presentation" cellPadding={0} cellSpacing={0} style={table}>
      <tbody>
        {items.map((item, i) => (
          <tr key={item}>
            <td valign="top" style={{ width: 30, padding: '8px 0', fontFamily: SERIF, fontSize: 20, color: COLOR.cognac, lineHeight: 1.1 }}>{i + 1}</td>
            <td valign="top" style={{ padding: '8px 0', fontSize: 15, lineHeight: 1.55, color: COLOR.secondary }}>{item}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export type Action = { label: string; href: string; secondary?: boolean }

export function Actions({ items }: { items: Action[] }) {
  return (
    <table role="presentation" cellPadding={0} cellSpacing={0} style={{ borderCollapse: 'collapse', marginTop: 28 }}>
      <tbody>
        <tr>
          {items.map((a) => (
            <td key={a.href} style={{ paddingRight: 10, paddingBottom: 8 }}>
              <a
                href={a.href}
                style={{
                  display: 'inline-block',
                  padding: '13px 22px',
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  textDecoration: 'none',
                  backgroundColor: a.secondary ? COLOR.card : COLOR.obsidian,
                  color: a.secondary ? COLOR.ink : COLOR.ivory,
                  border: `1px solid ${a.secondary ? COLOR.cognac : COLOR.obsidian}`,
                }}
              >
                {a.label}
              </a>
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  )
}

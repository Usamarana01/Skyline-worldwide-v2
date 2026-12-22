import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { PRIMARY_NAV } from '@/lib/site'

export function PageMenu({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState('')
  const hover = useRef('')
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!expanded) return
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setExpanded('')
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [expanded])

  return (
    <div
      className="page-menu"
      ref={root}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded('')
      }}
      onKeyDown={event => {
        if (event.key === 'Escape' && expanded) {
          event.stopPropagation()
          root.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus()
          setExpanded('')
        }
      }}
    >
      {PRIMARY_NAV.map(item => (
        <div
          className="page-group"
          key={item.href}
          onPointerEnter={event => {
            if (onNavigate || event.pointerType !== 'mouse') return
            hover.current = item.href
            setExpanded(item.href)
          }}
          onPointerLeave={event => {
            if (event.pointerType !== 'mouse' || hover.current !== item.href) return
            hover.current = ''
            if (!event.currentTarget.querySelector('.page-links :focus')) setExpanded('')
          }}
        >
          <button
            type="button"
            className={pathname === item.href || pathname.startsWith(item.href + '/') || item.children.some(([, href]) => href === pathname || pathname.startsWith(href + '/')) ? 'current-section' : ''}
            aria-expanded={expanded === item.href}
            aria-label={item.label + ' pages'}
            onClick={event => {
              if (event.detail && hover.current === item.href && expanded === item.href) {
                hover.current = ''
                return
              }
              hover.current = ''
              setExpanded(expanded === item.href ? '' : item.href)
            }}
          >
            {item.label}
          </button>
          {expanded === item.href && (
            <div className="page-links">
              <a className="section-overview" href={item.href} onClick={onNavigate}>
                {item.label === 'About' ? 'About Skyline' : item.label + ' overview'} <span aria-hidden="true">↗</span>
              </a>
              {item.children.map(([label, href]) => (
                <a href={href} aria-current={pathname === href ? 'page' : undefined} key={href} onClick={onNavigate}>{label}</a>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

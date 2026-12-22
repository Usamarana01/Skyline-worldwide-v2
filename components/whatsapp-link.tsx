import { BUSINESS } from '@/lib/site'

export function WhatsAppLink() {
  if (!BUSINESS.whatsappHref) return null
  return (
    <a
      className="whatsapp-icon"
      href={BUSINESS.whatsappHref}
      aria-label="Chat with Skyline dispatch on WhatsApp"
      title="WhatsApp dispatch"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg viewBox="0 0 24 24" width="29" height="29" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M12 1.2a10.7 10.7 0 0 0-9.3 16L1.2 23l5.9-1.55A10.7 10.7 0 1 0 12 1.2Zm0 1.9a8.8 8.8 0 1 1-4.5 16.4l-.34-.2-3.3.87.88-3.2-.23-.36A8.8 8.8 0 0 1 12 3.1Z" />
        <path d="M8.45 6.85c-.38 0-.7.13-.98.45-.4.44-1 1.08-1 2.35 0 1.38.97 2.8 1.12 3 .16.22 1.96 3.08 4.86 4.22 2.4.94 3.2.68 3.78.48.66-.24 1.65-1.03 1.78-1.96.1-.73.07-.88-.19-1.02l-2.55-1.21c-.32-.13-.51-.09-.7.17l-1.04 1.27c-.17.2-.4.22-.68.08a7.15 7.15 0 0 1-3.37-2.95c-.16-.27-.02-.43.13-.6l.77-.96c.15-.23.15-.44.05-.68l-1-2.32c-.13-.28-.27-.32-.5-.32Z" />
      </svg>
    </a>
  )
}

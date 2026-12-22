# Skyline-wordwide
# Skyline-worldwide-v2

## Form emails (Resend)

The **Get a Quote** form (`/quote`) and the **Contact** page message form (`/contact`) send email through [Resend](https://resend.com):

| Form | Dispatch gets | Customer gets |
| --- | --- | --- |
| Quote | "Quote request SKY-… · trip · date · name", with the full itinerary. Reply goes straight to the customer. | "We received your quote request", with their reference, itinerary and next steps. Reply goes to dispatch. |
| Contact | "Website message · topic · name", with the message. Reply goes straight to the customer. | "We received your message", with a copy of it. |

Setup:

1. In Resend, add and verify the domain `skylineworldwidetrans.com` (Domains → Add domain, then add the DNS records it shows).
2. Create an API key (API Keys → Create, "Sending access").
3. Set the variables from `.env.example` in Vercel (and in `.env.local` for local work). Only `RESEND_API_KEY` is required; redeploy after adding it.

Templates live in `lib/email/templates.tsx` (layout and building blocks in `lib/email/layout.tsx`). `RESERVATION_WEBHOOK_URL` still works and can be used alongside Resend. Submissions are rejected with a "call dispatch" message only if neither is configured or both fail. A hidden honeypot field and a per-visitor limit keep bots out.

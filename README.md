# DNA Jewelry

Next.js website for DNA Jewelry.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

Set these environment variables on Netlify or Vercel (not in Git):

**Email (inquiries + order notifications)**

- `RESEND_API_KEY`
- `INQUIRY_TO_EMAIL`
- `RESEND_FROM_EMAIL`

**Checkout (Stripe)**

- `STRIPE_SECRET_KEY` — from [Stripe Dashboard](https://dashboard.stripe.com/apikeys) (use test keys while developing)
- `STRIPE_WEBHOOK_SECRET` — from Stripe → Developers → Webhooks → endpoint `https://YOUR-SITE/api/stripe/webhook`, event `checkout.session.completed`
- `NEXT_PUBLIC_SITE_URL` — e.g. `https://your-site.netlify.app` (used for checkout redirects)

### Stripe webhook (required for order emails)

After deploy, add a webhook URL: `https://YOUR-SITE/api/stripe/webhook` and subscribe to **checkout.session.completed**. Copy the signing secret into `STRIPE_WEBHOOK_SECRET`.

Local testing: `stripe listen --forward-to localhost:3000/api/stripe/webhook`

### Blind-ship workflow

1. Customer clicks **Buy now** and pays on Stripe Checkout (shipping address collected there).
2. You receive an email with **SHIP TO** details—paste into your wholesale site.
3. Place the wholesale order to that address (blind ship). Forward tracking to the customer.

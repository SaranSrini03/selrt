# Selrt; anime art eCommerce

Premium anime-style digital art store with cyberpunk visual language, animated UI, commission flow, secure download scaffolding, and payment-ready APIs.

## Stack

- Next.js App Router + TypeScript strict
- Tailwind CSS v4
- Framer Motion
- SWR hooks for API data fetching
- Razorpay + Stripe-ready backend routes
- Email notification scaffolding via Nodemailer
- Cloudinary-ready image integration points

## Features shipped

- Landing page with hero, featured artworks, testimonials, artist story, and Instagram-style feed
- Shop page with search, price filter, and category filter
- Product page with gallery and add-to-cart flow
- Commission page with dynamic pricing and AI preview mock with watermark
- Cart + checkout + success pages
- User dashboard for order history and download states
- Wishlist and limited drops sections
- Admin panel scaffold for artwork upload and management
- API routes for products, commission submissions, AI preview mock, Razorpay order creation, and secure download token flow

## Folder structure

- `app/` routes and API endpoints
- `components/` reusable layout, store, and UI primitives
- `hooks/` SWR and cart hooks
- `lib/` typed models, product seeds, pricing logic, and shared utils

## Environment setup

Copy `.env.example` to `.env.local` and set values.

Required keys:
- Razorpay: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
- Stripe (optional): `STRIPE_SECRET_KEY`
- Email notifications: `SMTP_USER`, `SMTP_PASS`
- Secure download gate: `DOWNLOAD_TOKEN`
- Cloudinary uploads: `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`

## Local run

```bash
npm install
npm run lint
```

Use your existing local dev command after setting env values.

## Notes

- Auth page is wired as provider-ready UI; connect Firebase Auth or Better Auth handlers using your keys.
- AI preview is mocked by API route now; swap with your model pipeline when ready.
- Secure downloads use a token-gated endpoint; replace with signed URLs and order ownership checks in production.
# Health Inspector Records

Angular 22 site: releases list (Bandcamp links + direct purchase), updates (blog), and an in-browser admin portal.
Backend is Firebase (Auth, Firestore, Storage, Functions, Hosting) + Stripe Checkout.

## Run locally

```
npm install
npm start        # http://localhost:4200
```

Until Firebase is configured, the site shows the bundled catalog (everything "sold out") and the updates/admin/checkout are inactive.

## One-time setup

1. **Firebase project** — create one at console.firebase.google.com, upgrade to the Blaze plan (needed for Functions; cost is ~$0 at label volume).
   Enable: Authentication (Email/Password), Firestore, Storage.
   Add a Web app and paste its config into `src/app/firebase.ts`.
2. **Your admin account** — Authentication > Users > Add user (your email + password). Copy its UID.
   Firestore > start collection `admins` > document ID = that UID (any field, e.g. `ok: true`).
3. **Stripe** — create an account at stripe.com and grab the secret key (use test mode first).
4. **Deploy**
   ```
   npm i -g firebase-tools && firebase login && firebase use --add
   (cd functions && npm install)
   firebase functions:secrets:set STRIPE_SECRET_KEY
   firebase deploy --only firestore:rules,storage,functions
   ```
   Then in Stripe > Developers > Webhooks add the `stripeWebhook` function URL (printed by the deploy), event `checkout.session.completed`, and set its signing secret:
   ```
   firebase functions:secrets:set STRIPE_WEBHOOK_SECRET
   firebase deploy --only functions
   ```
5. **Go live** — `npm run build && firebase deploy --only hosting`, then connect `healthinspectorrecords.com` under Hosting > Add custom domain. Update DNS at your registrar as instructed.
   Set `SITE_URL` (default `https://healthinspectorrecords.com`) in `functions/.env` if different.

## Using the admin

Go to `/admin` (link in the footer) and sign in.
- **Updates** — write, upload images, save as draft or publish.
- **Releases** — add/edit releases, links, formats, prices and stock. First time: "Import existing catalog", then set stock.
- **Orders** — see paid orders with shipping addresses; mark shipped. Stock decreases automatically on payment.
- **Messages** — contact form submissions.

Shipping rates (US $5, international $18) are in `functions/index.js`.

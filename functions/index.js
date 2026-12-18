const { onCall, onRequest, HttpsError } = require('firebase-functions/v2/https');
const { defineSecret, defineString } = require('firebase-functions/params');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const Stripe = require('stripe');

initializeApp();
const db = getFirestore();

const STRIPE_SECRET_KEY = defineSecret('STRIPE_SECRET_KEY');
const STRIPE_WEBHOOK_SECRET = defineSecret('STRIPE_WEBHOOK_SECRET');
const SITE_URL = defineString('SITE_URL', { default: 'https://healthinspectorrecords.com' });

// Shipping rates in cents. Edit to taste.
const SHIPPING = {
  US: { label: 'US shipping', amount: 500, days: [3, 7] },
  INTL: { label: 'International shipping', amount: 1800, days: [7, 21] }
};
const INTL_COUNTRIES = [
  'CA', 'MX', 'GB', 'IE', 'FR', 'DE', 'NL', 'BE', 'ES', 'IT', 'SE', 'NO', 'DK', 'FI', 'AT', 'CH', 'PL', 'PT',
  'AU', 'NZ', 'JP'
];

exports.createCheckoutSession = onCall({ secrets: [STRIPE_SECRET_KEY], cors: true }, async (req) => {
  const lines = Array.isArray(req.data?.lines) ? req.data.lines : [];
  if (!lines.length || lines.length > 30) throw new HttpsError('invalid-argument', 'Cart is empty.');

  const lineItems = [];
  const meta = [];
  for (const l of lines) {
    const qty = Math.floor(Number(l.quantity));
    if (!l.releaseId || !(qty > 0)) throw new HttpsError('invalid-argument', 'Bad cart line.');
    const snap = await db.doc(`releases/${String(l.releaseId)}`).get();
    const release = snap.data();
    const format = release?.formats?.find((f) => f.type === l.formatType);
    if (!format) throw new HttpsError('not-found', 'An item in your cart is no longer available.');
    if (format.stock < qty) throw new HttpsError('failed-precondition', `Only ${format.stock} of "${release.title}" (${format.type}) left.`);
    lineItems.push({
      quantity: qty,
      price_data: {
        currency: 'usd',
        unit_amount: Math.round(format.price * 100),
        product_data: {
          name: `${release.title} — ${release.artist} (${format.type})`,
          ...(release.imageUrl?.startsWith('http') ? { images: [release.imageUrl] } : {})
        }
      }
    });
    meta.push(`${snap.id}|${format.type}|${qty}`);
  }

  const stripe = new Stripe(STRIPE_SECRET_KEY.value());
  const site = SITE_URL.value().replace(/\/$/, '');
  const rate = (r, countries) => ({
    shipping_rate_data: {
      type: 'fixed_amount',
      display_name: r.label,
      fixed_amount: { amount: r.amount, currency: 'usd' },
      delivery_estimate: { minimum: { unit: 'business_day', value: r.days[0] }, maximum: { unit: 'business_day', value: r.days[1] } }
    }
  });

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: lineItems,
    shipping_address_collection: { allowed_countries: ['US', ...INTL_COUNTRIES] },
    shipping_options: [rate(SHIPPING.US), rate(SHIPPING.INTL)],
    success_url: `${site}/thanks`,
    cancel_url: `${site}/cart`,
    metadata: { items: meta.join(',') }
  });
  return { url: session.url };
});

// Stripe calls this after payment. Records the order and decrements stock.
exports.stripeWebhook = onRequest({ secrets: [STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET] }, async (req, res) => {
  const stripe = new Stripe(STRIPE_SECRET_KEY.value());
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.rawBody, req.headers['stripe-signature'], STRIPE_WEBHOOK_SECRET.value());
  } catch (e) {
    res.status(400).send('Bad signature');
    return;
  }
  if (event.type !== 'checkout.session.completed') {
    res.json({ received: true });
    return;
  }

  const s = event.data.object;
  const items = (s.metadata?.items ?? '').split(',').filter(Boolean).map((x) => {
    const [releaseId, formatType, quantity] = x.split('|');
    return { releaseId, formatType, quantity: Number(quantity) };
  });

  await db.runTransaction(async (tx) => {
    const orderRef = db.doc(`orders/${s.id}`);
    if ((await tx.get(orderRef)).exists) return; // already processed (Stripe retries)
    const refs = items.map((i) => db.doc(`releases/${i.releaseId}`));
    const snaps = await Promise.all(refs.map((r) => tx.get(r)));
    const named = items.map((i, n) => ({ ...i, title: snaps[n].data()?.title ?? i.releaseId }));
    snaps.forEach((snap, n) => {
      const data = snap.data();
      if (!data) return;
      const formats = data.formats.map((f) =>
        f.type === items[n].formatType ? { ...f, stock: Math.max(0, f.stock - items[n].quantity) } : f
      );
      tx.update(refs[n], { formats });
    });
    tx.set(orderRef, {
      email: s.customer_details?.email ?? '',
      name: s.customer_details?.name ?? '',
      amountTotal: s.amount_total,
      shipping: s.collected_information?.shipping_details ?? s.shipping_details ?? null,
      items: named,
      status: 'paid',
      createdAt: Date.now()
    });
  });
  res.json({ received: true });
});

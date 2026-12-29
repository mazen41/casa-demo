# Verification — CASA DE' ETHYL demo (2026-12-29)

## Live brand check (Mazen's Chrome + web EN/AR) — PASS
- @casa_de_ethyl: 129 posts, 28K followers, verified, bio "An Architect reimagining Egypt's cultural heritage into abstract silver & architectural designs that whisper timeless tales."
- Bio links: Facebook + Egyptian Streets (16 Nov 2026) + Gulf Magazine articles only. No store/website/WhatsApp.
- Dec 2026 posts: 1, 13, 16, 23 Dec. Latest THE LIVING HERITAGE (558 likes). Story-led, no discounts, no prices in captions/comments sampled.
- Web: no own website/app; sells via Instagram/Facebook only (Egyptian Streets). Founder Atheel Medhat, architect, founded Feb 2023, ~1 month/design, handmade pure silver, Grand Egyptian Museum events.
- Prices: none published anywhere found → all demo prices ESTIMATED, labelled on ribbon/cards/cart/summary/footer/confirmation.

## Build / phone test
- `npm run build` passes (Next 15.5.9, static /).
- Playwright Chromium emulation 320/360/390px × AR/EN × home/catalogue/cart/checkout/card-payment/confirmation: zero horizontal overflow everywhere (scrollWidth == innerWidth), inputs 16px / 50px tall, form before summary, sticky place-order visible, 27 governorates, order number shown on confirmation in all 6 runs.
- Screenshots: shots/ (390px AR/EN set + 320 AR home). Full set was in /tmp/casa-shots during the run.
- One real bug found & fixed during testing: RTL overflow at 320px (header wordmark/grid min-content).

## Photos
14 real post images downloaded via SaveFrom in Mazen's Chrome (Column of Life, Living Heritage, Bab El Hara ×2, Casa Anthology, Wearable Architecture, Kinda Chic, Legacy, Unbound Cartouche, Ancient Egypt Nile, Dar Al-Zaman, Three Visions, Mashrabiya, Ancient Egypt Future). Originals in public/images/; compressed WebP data URIs in app/images.js so the text-only GitHub push still deploys with photos. Logo not extracted — wordmark set in type, never faked.

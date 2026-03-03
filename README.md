# My Garage Hub

## Listings tab

This repository now includes a mobile `Listings` tab screen at `app/(tabs)/listings.tsx`.

### What it does
- Lets users search for car listings by make/model/year.
- Shows a unified in-app listing feed (from `EXPO_PUBLIC_LISTINGS_FEED_URL` if configured).
- Falls back to demo listings when no feed URL is configured.
- Adds one-tap source links for:
  - Classic.com
  - Cars & Bids
  - eBay Motors
  - Facebook Marketplace

### Why this approach
Direct scraping from marketplace sites is typically restricted by their terms/rate limits. The app supports:
1. A compliant API feed you control (`EXPO_PUBLIC_LISTINGS_FEED_URL`), and
2. Direct deep-links to source search pages.

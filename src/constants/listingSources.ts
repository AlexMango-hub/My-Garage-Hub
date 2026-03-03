import type { ListingSource } from '../types/listing';

export const LISTING_SOURCE_LABELS: Record<ListingSource, string> = {
  classic: 'Classic.com',
  carsandbids: 'Cars & Bids',
  ebay: 'eBay Motors',
  facebook: 'Facebook Marketplace',
  bringatrailer: 'Bring a Trailer',
  other: 'Other',
};

export const SEARCH_BASE_URLS: Record<ListingSource, string> = {
  classic: 'https://www.classic.com/search/',
  carsandbids: 'https://carsandbids.com/search',
  ebay: 'https://www.ebay.com/sch/i.html',
  facebook: 'https://www.facebook.com/marketplace/search',
  bringatrailer: 'https://bringatrailer.com/search/',
  other: '',
};

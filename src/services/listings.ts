import { SEARCH_BASE_URLS } from '../constants/listingSources';
import type { CarListing, ListingSource } from '../types/listing';

const FALLBACK_LISTINGS: CarListing[] = [
  {
    id: 'demo-classic-1',
    source: 'classic',
    title: '1993 Porsche 911 Carrera 2',
    year: 1993,
    price: '$89,500',
    mileage: '62,100 mi',
    location: 'Austin, TX',
    url: 'https://www.classic.com/search/911-carrera/',
  },
  {
    id: 'demo-cnb-1',
    source: 'carsandbids',
    title: '2018 BMW M3 Competition',
    year: 2018,
    price: '$47,000',
    mileage: '41,220 mi',
    location: 'Los Angeles, CA',
    url: 'https://carsandbids.com/search?q=BMW%20M3%20Competition',
  },
  {
    id: 'demo-ebay-1',
    source: 'ebay',
    title: '2002 Chevrolet Corvette Z06',
    year: 2002,
    price: '$28,999',
    mileage: '73,001 mi',
    location: 'Orlando, FL',
    url: 'https://www.ebay.com/sch/i.html?_nkw=Corvette+Z06',
  },
];

const API_URL = process.env.EXPO_PUBLIC_LISTINGS_FEED_URL;

export async function fetchMarketplaceListings(query?: string): Promise<CarListing[]> {
  if (!API_URL) {
    return query ? filterListings(FALLBACK_LISTINGS, query) : FALLBACK_LISTINGS;
  }

  try {
    const url = query
      ? `${API_URL}?q=${encodeURIComponent(query)}`
      : API_URL;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Listings API returned ${response.status}`);
    }

    const data = (await response.json()) as CarListing[];
    return data;
  } catch {
    return query ? filterListings(FALLBACK_LISTINGS, query) : FALLBACK_LISTINGS;
  }
}

export function buildMarketplaceSearchUrl(source: ListingSource, query: string): string {
  const trimmed = query.trim();
  const encoded = encodeURIComponent(trimmed);

  switch (source) {
    case 'classic':
      return `${SEARCH_BASE_URLS.classic}${encoded}`;
    case 'carsandbids':
      return `${SEARCH_BASE_URLS.carsandbids}?q=${encoded}`;
    case 'ebay':
      return `${SEARCH_BASE_URLS.ebay}?_nkw=${encoded}`;
    case 'facebook':
      return `${SEARCH_BASE_URLS.facebook}/?query=${encoded}`;
    case 'bringatrailer':
      return `${SEARCH_BASE_URLS.bringatrailer}${encoded}`;
    default:
      return '';
  }
}

function filterListings(listings: CarListing[], query: string): CarListing[] {
  const q = query.toLowerCase().trim();

  return listings.filter((listing) => {
    const haystack = [listing.title, listing.location, listing.price, listing.mileage]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

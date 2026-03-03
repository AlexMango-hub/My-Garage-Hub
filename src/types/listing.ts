export type ListingSource =
  | 'classic'
  | 'carsandbids'
  | 'ebay'
  | 'facebook'
  | 'bringatrailer'
  | 'other';

export interface CarListing {
  id: string;
  title: string;
  year?: number;
  price?: string;
  mileage?: string;
  location?: string;
  imageUrl?: string;
  source: ListingSource;
  url: string;
  listedAt?: string;
}

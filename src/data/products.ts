export interface ScreenPreview {
  title: string;
  rows: string[];
  action: string;
}

export interface Product {
  name: string;
  status: string;
  description: string;
  preview: ScreenPreview;
  link?: { href: string; label: string };
}

// Add a product here and it appears on the site.
export const products: Product[] = [
  {
    name: 'MedVeda',
    preview: { title: 'Today', rows: ['Steps', 'Sleep', 'Nutrition goals'], action: 'Explore services' },
    status: 'In development',
    description: 'A wellness and health facilitation app: explore services, track everyday goals and connect with care where available.',
    link: { href: 'https://medvedawellness.com', label: 'Visit MedVeda' },
  },
  {
    name: 'Software Marketplace',
    link: { href: 'https://marketplace.innosyntaxsolutions.com', label: 'Visit Software Marketplace' },
    preview: { title: 'Browse apps', rows: ['Booking app', 'Billing app', 'Delivery app'], action: 'Contact maker' },
    status: 'In development',
    description: 'A marketplace where app makers can sell their apps directly to clients.',
  },
  {
    name: 'Style Garden',
    link: { href: 'https://stylegarden.innosyntaxsolutions.com', label: 'Visit Style Garden' },
    preview: { title: 'New outfit', rows: ['Choose a design', 'Pick your cloth', 'Select a tailor'], action: 'Place order' },
    status: 'In development',
    description: 'Brings together customers, fabric providers and tailors: pick a design and cloth, then get it stitched.',
  },
];

export interface Product {
  name: string;
  status: string;
  description: string;
  points?: string[];
  note?: string;
  link?: { href: string; label: string };
}

// Add a product here and it appears on the site.
export const products: Product[] = [
  {
    name: 'MedVeda',
    points: [
      'Shop health categories, pharmacy, and curated products, plus discover health packages and offers.',
      'Explore services, online courses, and “meet our doctors” when booking is enabled for your area.',
      'Track targets and activity (steps, sleep, nutrition-style goals) to support everyday wellness habits.',
      'Optional AI-assisted suggestions are non-clinical, not a diagnosis or prescription.',
    ],
    note: 'MedVeda does not replace emergency care or in-person treatment. For emergencies, contact local emergency services. Features vary by location.',
    status: 'In development',
    description: 'A wellness and health facilitation app: explore services, track everyday goals and connect with care where available.',
    link: { href: 'https://medvedawellness.com', label: 'Visit MedVeda' },
  },
  {
    name: 'Software Marketplace',
    points: [
      'App makers will be able to list their apps with features and screenshots.',
      'Clients will be able to browse apps and compare what each one offers.',
      'Buyers and makers will deal with each other directly.',
      'Each maker will get a dashboard to manage listings and enquiries.',
    ],
    link: { href: 'https://marketplace.innosyntaxsolutions.com', label: 'Visit Software Marketplace' },
    status: 'In development',
    description: 'A marketplace where app makers can sell their apps directly to clients.',
  },
  {
    name: 'Style Garden',
    points: [
      'Customers will be able to browse designs and choose a style they like.',
      'Fabric providers will be able to showcase their cloth options.',
      'Tailors will be able to take up stitching orders from customers.',
      'Vendors will get a dashboard to manage their listings and orders.',
    ],
    link: { href: 'https://stylegarden.innosyntaxsolutions.com', label: 'Visit Style Garden' },
    status: 'In development',
    description: 'Brings together customers, fabric providers and tailors: pick a design and cloth, then get it stitched.',
  },
];

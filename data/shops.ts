export const REGIONS = ['KwaZulu-Natal', 'Pretoria'] as const;
export type Region = (typeof REGIONS)[number];

export type Shop = {
  name: string;
  region: Region;
  address: string;
  hours: string[]; // one entry per line
  phone: string;
  open24?: true; // shows the "Open 24/7" badge
  halal?: true; // shows the Halal badge (public/assets/icons/halal.svg, from the Figma Components page)
};

// The Shops page, the homepage store picker and the contact form all read from this list.
export const SHOPS: Shop[] = [
  {
    name: 'Overport',
    region: 'KwaZulu-Natal',
    address: '236-240 Felix Dlamini Road, Overport, 4091',
    hours: ['24 hours, 7 days a week'],
    phone: '031 207 3496',
    open24: true,
    halal: true,
  },
  {
    name: 'Shelly Beach',
    region: 'KwaZulu-Natal',
    address: 'The Coffee Shop, Shelly Beach Hospital, Lot 2489 Flaming Road, Shelly Beach 4265',
    hours: ['Weekdays 7am – 8pm · Weekends 7am – 6pm'],
    phone: '087 158 3252',
  },
  {
    name: 'Umgeni',
    region: 'KwaZulu-Natal',
    address: 'JT Ross Park, The Boiler Room, Lion Match Office Park, 892 Umgeni Rd, Durban, 4001',
    hours: ['7am – 3:30pm'],
    phone: '081 798 1538',
  },
  {
    name: 'Hillcrest',
    region: 'KwaZulu-Natal',
    address: 'The Junction, 5 Inanda Road, Hillcrest 3650',
    hours: ['9am – 9pm'],
    phone: '078 905 7975',
  },
  {
    name: 'Morningside',
    region: 'KwaZulu-Natal',
    address: '159 Gordon Road, Morningside',
    hours: ['10am – 8pm daily'],
    phone: '073 007 0863',
  },
  {
    name: 'Umhlanga',
    region: 'KwaZulu-Natal',
    address: '23 Lagoon Drive, Umhlanga',
    hours: ['10am – 8pm daily'],
    phone: '068 810 7252',
  },
  {
    name: 'Pinetown',
    region: 'KwaZulu-Natal',
    address: '161 Josiah Gumede Rd, Pinetown',
    hours: ['9am – 5:30pm'],
    phone: '031 701 2272',
  },
  {
    name: 'Durban North',
    region: 'KwaZulu-Natal',
    address: 'Shop 8A, 8-12 Mackeurtan Ave, Durban North',
    hours: ['8am – 8pm'],
    phone: '031 020 3747',
  },
  {
    name: 'Umdloti',
    region: 'KwaZulu-Natal',
    address: 'Umdloti Centre, South Beach Road, next to Total Garage',
    hours: ['8am – 8pm'],
    phone: '031 020 2251',
  },
  {
    name: 'Montana',
    region: 'Pretoria',
    address: 'BP Montana, 369 Serissa Rd, Sinoville, Pretoria, 0129',
    hours: ['Wed, Fri & Sat 8am – 9pm', 'Mon, Tue, Thu & Sun 8am – 8pm'],
    phone: '012 002 6757',
    halal: true,
  },
];

// Shown under "New shops" on the Shops page and as open jobs on the Careers page
export const COMING_SOON: { name: string; region: Region }[] = [
  { name: 'Salt Rock', region: 'KwaZulu-Natal' },
  { name: 'Durban CBD', region: 'KwaZulu-Natal' },
];

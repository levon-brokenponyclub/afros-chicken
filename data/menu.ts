// Menu page content, in page order. Photos are the file names in public/assets/images/products/.

export type Product = {
  name: string;
  price: string;
  photo: string;
  description?: string;
  tag?: string; // sticker on the photo, e.g. 'New'
  crispyPhoto?: true; // a crispy-<photo>.jpg exists and shows when "Crispy panko" is picked
  oneWay?: true; // no grilled/crispy switch, even in a grilledOrCrispy category
};

export type Category = {
  id: string; // the /menu#<id> link
  name: string;
  note?: string;
  thumb: string;
  grilledOrCrispy?: true; // customers choose grilled or crispy panko
  sauced?: true; // customers choose one of the flavours
  products: Product[];
};

export const MENU: Category[] = [
  {
    id: 'breakfast',
    name: 'Breakfast',
    thumb: 'bacon-and-egg-roll',
    products: [
      { name: 'Bacon & egg roll', price: 'R39', photo: 'bacon-and-egg-roll' },
      {
        name: 'Regmaaker',
        price: 'R85',
        photo: 'regmaaker',
        description: 'Fried egg, bacon, strips, livers, chips & toasted roll – choose a sauce',
      },
      {
        name: 'Babalas wrap',
        price: 'R75',
        photo: 'babalas-wrap',
        description: '2 eggs, 3 rashers streaky bacon, cheese & chips',
      },
    ],
  },
  {
    id: 'flamed',
    name: 'Flame grilled',
    note: "Marinated, then flame grilled – add your favourite Afro's sauce. Only available at selected shops.",
    thumb: 'half-chicken-and-chips',
    sauced: true,
    products: [
      {
        name: "Afro's chicken meal",
        price: 'R169',
        photo: 'full-chicken-meal',
        description: 'With large chips & 4 rolls',
      },
      { name: 'Family meal', price: 'R199', photo: 'family-meal', description: 'With chips, coleslaw, 4 rolls & 1.5L' },
      { name: 'Full chicken paella', price: 'R159', photo: 'full-chicken-paella' },
      { name: 'Full chicken', price: 'R145', photo: 'full-chicken', description: 'No side' },
      { name: '1/2 chicken & chips', price: 'R89', photo: 'half-chicken-and-chips' },
      { name: '1/2 chicken paella', price: 'R89', photo: 'half-chicken-paella' },
      {
        name: '1/2 chicken meal',
        price: 'R110',
        photo: 'half-meal-chips-roll-and-buddy',
        description: 'Chips, roll & buddy',
      },
      { name: '1/4 chicken & chips', price: 'R55', photo: 'quarter-chicken-and-chips' },
      { name: '1/4 chicken paella', price: 'R55', photo: 'quarter-chicken-paella' },
      { name: '1/4 chicken meal', price: 'R79', photo: 'quarter-meal', description: 'Chips, roll & buddy' },
    ],
  },
  {
    id: 'strips',
    name: 'Strips',
    note: 'Add bacon or avo',
    thumb: 'strips-and-side-large',
    grilledOrCrispy: true,
    products: [
      { name: 'Strips & chips – regular', price: 'R59', photo: 'strips-and-side-regular', crispyPhoto: true },
      { name: 'Strips & chips – large', price: 'R79', photo: 'strips-and-side-large', crispyPhoto: true },
      { name: 'Strips paella', price: 'R79', photo: 'strips-paella', crispyPhoto: true },
    ],
  },
  {
    id: 'burgers',
    name: 'Burgers',
    thumb: 'burger-and-chips',
    grilledOrCrispy: true,
    products: [
      {
        name: 'Grilled chicken burger',
        price: 'R65',
        photo: 'burger',
        description: 'With tomato & lettuce',
        oneWay: true,
      },
      { name: 'Panko crispy burger', price: 'R65', photo: 'crispy-burger', description: 'With coleslaw', oneWay: true },
      { name: 'Burger & chips', price: 'R79', photo: 'burger-and-chips', crispyPhoto: true },
      { name: 'Cheese burger & chips', price: 'R91', photo: 'cheese-burger', crispyPhoto: true },
      { name: 'Bacon burger & chips', price: 'R97', photo: 'bacon-burger', crispyPhoto: true },
      { name: 'Bacon & avo burger & chips', price: 'R115', photo: 'bacon-and-avo-burger', crispyPhoto: true },
      {
        name: 'Monster burger meal',
        price: 'R139',
        photo: 'monster-burger-meal',
        description: '2 fillets, cheese, bacon, chips & buddy',
        crispyPhoto: true,
      },
      {
        name: 'Double up burger',
        price: 'R79',
        photo: 'double-up-burger-combo',
        description: '2 × burgers',
        crispyPhoto: true,
      },
    ],
  },
  {
    id: 'wraps',
    name: 'Wraps',
    thumb: 'wrap-and-chips',
    grilledOrCrispy: true,
    products: [
      {
        name: 'Classic wrap – coleslaw',
        price: 'R65',
        photo: 'classic-wrap',
        description: 'With chicken & coleslaw',
        crispyPhoto: true,
      },
      {
        name: 'Classic wrap – salad',
        price: 'R65',
        photo: 'classic-wrap-with-salad',
        description: 'With chicken & salad',
        crispyPhoto: true,
      },
      { name: 'Wrap & chips', price: 'R79', photo: 'wrap-and-chips', crispyPhoto: true },
      { name: 'Avo wrap & chips', price: 'R97', photo: 'avo-wrap-and-chips', crispyPhoto: true },
      { name: 'Bacon wrap & chips', price: 'R97', photo: 'bacon-wrap-and-chips', crispyPhoto: true },
      { name: 'Avo & bacon wrap & chips', price: 'R115', photo: 'avo-and-bacon-wrap-and-chips', crispyPhoto: true },
      {
        name: 'Hunga wrap',
        price: 'R68',
        photo: 'hunga-wrap',
        description: 'Crispy strips, coleslaw & chips – all in one',
        oneWay: true,
      },
      {
        name: 'Babalas wrap',
        price: 'R75',
        photo: 'babalas-wrap',
        description: '2 eggs, 3 rashers streaky bacon, cheese & chips',
        oneWay: true,
      },
    ],
  },
  {
    id: 'salads',
    name: 'Salads',
    note: "Garden salad with Afro's dressing",
    thumb: 'chicken-salad',
    grilledOrCrispy: true,
    products: [
      { name: 'Classic chicken salad', price: 'R79', photo: 'chicken-salad', crispyPhoto: true },
      { name: 'Chicken & avo salad', price: 'R97', photo: 'chicken-and-avo-salad', crispyPhoto: true },
    ],
  },
  {
    id: 'pops',
    name: "Afro's pops",
    note: 'Panko crusted deliciousness',
    thumb: 'pops-large',
    sauced: true,
    products: [
      { name: 'Large with chips', price: 'R79', photo: 'pops-large' },
      { name: 'Snack portion', price: 'R48', photo: 'pops-snack' },
    ],
  },
  {
    id: 'schnitzel',
    name: 'Schnitzel',
    note: 'With chips and/or coleslaw & your choice of dressing',
    thumb: 'single-schnitzel-and-side',
    products: [
      { name: 'Double', price: 'R95', photo: 'double-schnitzel-and-side' },
      { name: 'Single', price: 'R79', photo: 'single-schnitzel-and-side' },
    ],
  },
  {
    id: 'quick-bites',
    name: 'Quick bites',
    thumb: 'loaded-chips',
    products: [
      {
        name: 'Livers & toasted roll',
        price: 'R55',
        photo: 'livers-and-roll',
        description: 'Choose your sauce flavour',
      },
      { name: 'Livers on savoury rice', price: 'R59', photo: 'livers-paella' },
      {
        name: 'Pulled chicken sandwich',
        price: 'R39',
        photo: 'pulled-chicken-sandwich',
        description: "With Afro's dressing",
      },
      {
        name: 'Loaded chips',
        price: 'R49',
        photo: 'loaded-chips',
        description: "With crispy bacon & Afro's dressing – large sharing portion",
      },
    ],
  },
];

export const FLAVOURS = [
  { name: 'Lemony', icon: 'lemony' },
  { name: '50/50', icon: '50-50' },
  { name: 'Chilli', icon: 'chilli' },
  { name: 'Sweet chilli', icon: 'sweet-chilli' },
  { name: 'BBQ', icon: 'bbq' },
];

// "Add some more", shown with the flavours under Strips
export const EXTRAS = [
  { name: 'Avo', price: 'R18' },
  { name: 'Bacon', price: 'R18' },
  { name: 'Cheese', price: 'R12' },
];

// Homepage "Our food" cards. Photos are in public/assets/images/menu/.
export const HOME_CATEGORIES = [
  { category: 'breakfast', name: 'Breakfast', photo: 'babalas-wrap', tagline: 'Babalas? We got you' },
  { category: 'flamed', name: 'Flame grilled', photo: 'half-chicken-meal', tagline: 'Five flavours, flamed' },
  { category: 'strips', name: 'Strips', photo: 'strips-and-side-large', tagline: 'Grilled or crispy panko' },
  { category: 'burgers', name: 'Burgers', photo: 'burger-and-chips', tagline: 'Grilled or crispy, stacked' },
  { category: 'wraps', name: 'Wraps', photo: 'hunga-wrap', tagline: 'Huge 30cm wraps' },
  { category: 'salads', name: 'Salads', photo: 'chicken-salad', tagline: "With Afro's dressing" },
  { category: 'pops', name: 'Pops', photo: 'pops-large', tagline: 'Sauced or dusted' },
  { category: 'schnitzel', name: 'Schnitzel', photo: 'double-schnitzel-and-side', tagline: 'Golden, with a side' },
  { category: 'quick-bites', name: 'Quick bites', photo: 'loaded-chips', tagline: 'Small hunger, sorted' },
];

export const productPhoto = (photo: string) => `/assets/images/products/${photo}.jpg`;

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/1\/2/g, 'half')
    .replace(/1\/4/g, 'quarter')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** The part after # in a product link, e.g. /menu#burgers--monster-burger-meal */
export const productSlug = (category: Category, product: Product) => `${category.id}--${slugify(product.name)}`;

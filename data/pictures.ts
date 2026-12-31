// Page pictures by slot code (see the 30 Dec 2026 copy and layout brief). Files live in public/assets/images/pages/.
// A slot with no `file` is still waiting for its picture: <Picture> shows nothing until one is added here.

type Slot = { file?: string; alt: string };

export const PICTURES = {
  H1: { file: 'home-strips', alt: "Chicken strips and hand-cut chips from Afro's" },
  H2: { file: 'home-takeaway-bag', alt: "Afro's team member handing over a takeaway bag" },
  H3: { file: 'home-chips', alt: 'Skin-on, hand-cut chips' },
  H4: { file: 'home-wrap', alt: 'Chicken and coleslaw wrap with chips' },
  H5: { file: 'home-schnitzel', alt: 'Double chicken schnitzel with a side' },
  H6: { file: 'home-burger', alt: "Afro's chicken burger with hand-cut chips" },
  H7: { file: 'home-neighbours', alt: "Afro's team member holding a coffee and a breakfast roll" },
  A1: { file: 'about-chips', alt: 'Skin-on, hand-cut chips' },
  A2: { file: 'about-coleslaw', alt: 'Fresh coleslaw made in small batches' },
  A3: { file: 'about-half-chicken', alt: 'Flame-grilled half chicken with chips' },
  A4: { file: 'about-beachfront', alt: "Yellow Afro's container shop on the Durban beachfront" },
  F1: { file: 'functions-team', alt: "Afro's team laughing under a yellow gazebo" },
  // Functions slider, in order
  F2: { file: 'functions-gazebos', alt: "Two yellow Afro's gazebos set up at an outdoor event" },
  F3: { file: 'functions-trailer', alt: "Afro's gazebo and food trailer serving at an event" },
  F4: { file: 'functions-pop-up', alt: "Customers ordering at the Afro's gazebo" },
  F5: { file: 'functions-crew', alt: "Afro's crew in front of their gazebo and flags" },
  R1: { file: 'franchising-rules', alt: "Rules of the shop sign inside an Afro's" },
  R2: { file: 'franchising-sign', alt: "Afro's Chicken Shop sign with the sea behind it" },
  R3: { alt: "Stand-alone Afro's shop" },
  R5: { alt: "Afro's shop inside a garage site" },
  R6: { file: 'franchising-westville', alt: "Inside the large sit-down Afro's Chicken Shop in Westville" },
  R7: { file: 'franchising-umdloti', alt: "Inside the compact Afro's Chicken Shop in Umdloti, with the HOWZIT! counter" },
  B1: { file: 'b2b-counter', alt: "Afro's counter in a corporate canteen" },
  B2: { file: 'b2b-pop-up', alt: "Customers ordering at an Afro's pop-up counter" },
  B3: { file: 'b2b-pulled-chicken', alt: "Pulled chicken sandwich from Afro's" },
  B4: { file: 'b2b-hunga-wrap', alt: 'Hunga Wrap with crispy strips, coleslaw and chips' },
} satisfies Record<string, Slot>;

export type PictureSlot = keyof typeof PICTURES;

/**
 * Confirmed Christmas Fair stallholders shown in "Meet the stallholders" on
 * /christmas-fair. Every vendor here has agreed to Trybe sharing their
 * business, photos and handle on the website and socials.
 *
 * To add one: put a square-ish logo (optional) and 1–3 photos in
 * public/images/christmas-fair/stallholders/ and add an entry below. Keep bios
 * to two or three lines. Prices are deliberately not shown.
 */
export type Stallholder = {
  id: string;
  name: string;
  /** Short label under the logo, e.g. "Art prints". */
  kind: string;
  category: "Crafts & gifts" | "Food & treats" | "Children’s activities" | "Something else";
  bio: string;
  /** Optional: without one, the tile shows the name as a wordmark. */
  logo?: string;
  photos: { src: string; alt: string }[];
  /** Handle without the @. Optional: leave out if it isn't confirmed. */
  instagram?: string;
  website?: { url: string; label: string };
};

const IMG = "/images/christmas-fair/stallholders";

export const STALLHOLDERS: Stallholder[] = [
  {
    id: "sorcha-bridge",
    name: "Sorcha Bridge Photography",
    kind: "Art prints",
    category: "Crafts & gifts",
    bio: "Limited-edition artworks that mix photography with digital techniques and specialist print finishes. Vibrant birds, colour and texture: thoughtful Christmas gifts.",
    logo: `${IMG}/sorcha-bridge-logo.jpg`,
    photos: [
      { src: `${IMG}/sorcha-bridge-1.jpg`, alt: "Art print of a pink flamingo against a silver moon" },
      { src: `${IMG}/sorcha-bridge-2.jpg`, alt: "Art print of two colourful birds facing each other" },
      { src: `${IMG}/sorcha-bridge-3.jpg`, alt: "Art print of a hummingbird in front of a gold moon" },
    ],
    instagram: "sorchabridge",
    website: { url: "https://www.sorchabridge.com/", label: "sorchabridge.com" },
  },
  {
    id: "house17",
    name: "HOUSE17 Jewellery",
    kind: "Handmade jewellery",
    category: "Crafts & gifts",
    bio: "Nicola hand-carves every piece in her East London workshop, then casts it in recycled silver or 18ct gold vermeil using the ancient lost-wax technique.",
    logo: `${IMG}/house17-logo.jpg`,
    photos: [{ src: `${IMG}/house17-1.jpg`, alt: "Gold pendant necklaces from HOUSE17" }],
    instagram: "hous_e17",
    website: { url: "https://house17.co.uk/", label: "house17.co.uk" },
  },
  {
    id: "curated-wings",
    // Renamed from Bespoke Butterflies (3 Dec); same logo and photos.
    name: "Curated Wings",
    kind: "Framed butterflies",
    category: "Crafts & gifts",
    // Per Nyah (26 Nov): show the hand-framed butterflies only, not ornaments.
    bio: "Hand-curated butterflies from checkable, sustainable sources, set and pinned in handmade wooden frames. Straight from Portobello Road Market.",
    logo: `${IMG}/bespoke-butterflies-logo.jpg`,
    photos: [{ src: `${IMG}/bespoke-butterflies-1.jpg`, alt: "A blue butterfly in a handmade dark wooden frame" }],
    instagram: "Bespoke_Butterflies",
    website: { url: "https://curatedwings.co.uk/", label: "curatedwings.co.uk" },
  },
  {
    id: "cupcake-avenue",
    name: "The Cupcake Avenue",
    kind: "Festive cupcakes",
    category: "Food & treats",
    bio: "It’s beginning to look a lot like Christmas! Festive cupcakes, individually packaged, so they’re easy to take home (if they last that long).",
    logo: `${IMG}/cupcake-avenue-logo.jpg`,
    photos: [{ src: `${IMG}/cupcake-avenue-1.jpg`, alt: "A box of festive decorated cupcakes" }],
    instagram: "cupcakeav",
    website: { url: "https://cupcakeavenue.wixsite.com/cupcakeav", label: "Cupcake Avenue" },
  },
  // Added 3 Dec from the Tally applications (all consented to website + socials).
  {
    id: "helen-brough-studio",
    name: "Helen Brough Studio",
    kind: "Glass ornaments & prints",
    category: "Crafts & gifts",
    bio: "A festive pop-up of hand-painted, kiln-fired glass Christmas ornaments, framed prints and original watercolours. Thoughtful gifts full of colour, light and the joy of making.",
    photos: [{ src: `${IMG}/helen-brough-1.jpg`, alt: "A framed watercolour landscape in warm sunset colours" }],
    // Instagram on the form was "@heken_brough", which looks like a typo, so
    // it's left off until confirmed.
    website: { url: "https://www.helenbrough.com/", label: "helenbrough.com" },
  },
  {
    id: "keirai-skincare",
    name: "KeiRai Skincare",
    kind: "Natural skincare",
    category: "Crafts & gifts",
    bio: "Natural, handmade soaps, bath salts and skincare, made in small batches so every one is fresh. Four festive gift boxes, too.",
    logo: `${IMG}/keirai-logo.jpg`,
    photos: [{ src: `${IMG}/keirai-1.jpg`, alt: "KeiRai handmade soaps, bath salts and skincare laid out with spices" }],
    instagram: "keiraiskincare",
    website: { url: "https://www.keirai.com/", label: "keirai.com" },
  },
  {
    id: "light-it-up",
    name: "Light It Up",
    kind: "Faith & fitness",
    category: "Something else",
    bio: "Where faith meets fitness: gospel spin, Pilates and full-body workouts that bring people together to move, grow in confidence and encourage one another. Everyone’s welcome. Move · Grow · Glow.",
    photos: [{ src: `${IMG}/light-it-up-1.jpg`, alt: "Light It Up gospel spin class poster with two instructors" }],
    instagram: "lightitupfit_",
    website: { url: "https://lightitupfit.com/", label: "lightitupfit.com" },
  },
  {
    id: "momola",
    name: "Momola",
    kind: "Jewellery & accessories",
    category: "Crafts & gifts",
    bio: "A seasonal gift shop of handmade jewellery, scarves, bags, hair accessories and cufflinks.",
    logo: `${IMG}/momola-logo.jpg`,
    photos: [{ src: `${IMG}/momola-1.jpg`, alt: "A pair of colourful handmade Momola earrings" }],
    instagram: "momolalondon",
    website: { url: "https://www.momola.co.uk/", label: "momola.co.uk" },
  },
  {
    id: "sass-moss",
    name: "Sass Moss",
    kind: "Sea moss gels & juices",
    category: "Food & treats",
    bio: "Freshly made sea moss gels, juices and wellness shots, with natural ingredients, no added preservatives and a whole lot of love.",
    logo: `${IMG}/sass-moss-logo.jpg`,
    photos: [{ src: `${IMG}/sass-moss-1.jpg`, alt: "Three jars of Sass Moss sea moss gel" }],
    instagram: "sassmoss",
    website: { url: "https://sassmoss.co.uk/", label: "sassmoss.co.uk" },
  },
  // Added 9 Dec from the Tally applications (all consented to website + socials).
  {
    id: "aquora-wellness-tea",
    name: "Aquora Wellness Tea",
    kind: "Wellness tea gift boxes",
    category: "Food & treats",
    bio: "Eastern botanicals meet British-inspired flavours. Signature rose-shaped tea bags in beautiful gift boxes, in four blends from rose and longan to orange and cinnamon Earl Grey.",
    logo: `${IMG}/aquora-logo.jpg`,
    photos: [{ src: `${IMG}/aquora-1.jpg`, alt: "Aquora Wellness Tea gift boxes with a cup of tea on a table" }],
    instagram: "aquora.wellness.tea",
    website: { url: "https://awtea.co.uk/", label: "awtea.co.uk" },
  },
  {
    id: "visual-narrator",
    name: "The Visual Narrator",
    kind: "Illustrated gifts & homeware",
    category: "Crafts & gifts",
    bio: "Hand-illustrated cards, prints, ceramics, tea towels, cushions and wooden Christmas decorations. Perfect for crazy cat people, woodland fans and nautical lovers.",
    logo: `${IMG}/visual-narrator-logo.jpg`,
    photos: [{ src: `${IMG}/visual-narrator-1.jpg`, alt: "The Visual Narrator's stall full of illustrated cards, tea towels and gifts" }],
    instagram: "thevisualnarrator",
    website: { url: "https://www.thevisualnarrator.com/", label: "thevisualnarrator.com" },
  },
  {
    id: "sweetdoughthings",
    name: "SweetDoughThings",
    kind: "Sweets & treats",
    category: "Food & treats",
    bio: "Sugar-free candy floss, Pick & Mix, Candy Cane Cubes, Christmas sweet boxes, freshly made puff puff and popcorn. Something to make your festive season even sweeter.",
    logo: `${IMG}/sweetdoughthings-logo.jpg`,
    photos: [{ src: `${IMG}/sweetdoughthings-1.jpg`, alt: "Colourful bags of SweetDoughThings sugar-free candy floss" }],
    instagram: "sweetdoughthings",
    website: { url: "https://www.sweetdoughthings.co.uk/", label: "sweetdoughthings.co.uk" },
  },
  {
    id: "soap-opera-soaps",
    name: "Soap Opera Soaps",
    kind: "Soaps, candles & crochet",
    category: "Crafts & gifts",
    bio: "Handmade soaps, candles and aroma stones made with herbs and essential oils, plus crochet bags and art pieces created with mindfulness.",
    photos: [{ src: `${IMG}/soap-opera-soaps-1.jpg`, alt: "A market stall of handmade soaps, art and crochet bags in the sunshine" }],
    // The form listed three accounts (@_soapoperasoaps, @_sammysbags,
    // @_inspired_by_love_26); using the main business one.
    instagram: "_soapoperasoaps",
  },
  {
    id: "wholesome-living",
    name: "Wholesome Living",
    kind: "Natural skincare & crystals",
    category: "Crafts & gifts",
    bio: "Handmade natural skincare, hand-poured soy candles infused with crystals, and hand-wrapped crystal pendants. Rooted in nature, crafted for the soul.",
    logo: `${IMG}/wholesome-living-logo.jpg`,
    photos: [{ src: `${IMG}/wholesome-living-1.jpg`, alt: "Three jars of Wholesome Living body moisturiser" }],
    instagram: "whole_some_living_uk",
    website: { url: "https://wholesome-living-uk.square.site/", label: "wholesome-living-uk.square.site" },
  },
];

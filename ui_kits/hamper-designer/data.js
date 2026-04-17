// Catalogue of hamper items. Exported to window.
const CATEGORIES = [
  {
    id: 'nibbles',
    title: 'Nibbles',
    sub: 'Savoury · cheese, crackers',
    items: [
      { id: 'cheddar',  emoji: '🧀', name: 'Welsh cheddar',     price: 6.50 },
      { id: 'crackers', emoji: '🥖', name: 'Seeded crackers',   price: 3.50 },
      { id: 'nuts',     emoji: '🥜', name: 'Honey-roast nuts',  price: 4.00 },
      { id: 'olives',   emoji: '🫒', name: 'Marinated olives',  price: 4.50 },
    ],
  },
  {
    id: 'sweet',
    title: 'Sweet treats',
    sub: 'Chocolate, biscuits, fudge',
    items: [
      { id: 'choc',     emoji: '🍫', name: 'Sea-salt chocolate', price: 4.50 },
      { id: 'biscuits', emoji: '🍪', name: 'Butter shortbread',  price: 3.50 },
      { id: 'fudge',    emoji: '🍬', name: 'Vanilla fudge',      price: 5.00 },
      { id: 'brownies', emoji: '🧁', name: 'Brownie trio',       price: 6.00 },
    ],
  },
  {
    id: 'drinks',
    title: 'Drinks',
    sub: 'Something to raise',
    items: [
      { id: 'prosecco', emoji: '🍾', name: 'Prosecco',          price: 14.00 },
      { id: 'red',      emoji: '🍷', name: 'Rioja reserva',     price: 12.50 },
      { id: 'beer',     emoji: '🍺', name: 'Craft beer (×3)',   price: 9.00 },
      { id: 'choco',    emoji: '☕', name: 'Hot chocolate jar', price: 5.50 },
    ],
  },
  {
    id: 'extras',
    title: 'Extras',
    sub: 'The thoughtful details',
    items: [
      { id: 'candle',   emoji: '🕯️', name: 'Beeswax candle',    price: 8.00 },
      { id: 'cream',    emoji: '🧴', name: 'Hand cream',         price: 7.50 },
      { id: 'notebook', emoji: '📓', name: 'Linen notebook',     price: 9.00 },
      { id: 'ribbon',   emoji: '🎀', name: 'Silk ribbon bow',    price: 2.50 },
    ],
  },
];

// Flat item lookup
const ITEMS_BY_ID = {};
CATEGORIES.forEach(c => c.items.forEach(it => { ITEMS_BY_ID[it.id] = it; }));

function sizeLabel(count) {
  if (count === 0) return { label: 'Empty', tone: 'Your hamper is waiting' };
  if (count <= 4) return { label: 'Small',  tone: 'a sweet little gift' };
  if (count <= 8) return { label: 'Medium', tone: 'just right for a thank-you' };
  return { label: 'Large',  tone: 'a proper celebration' };
}

function formatPrice(p) {
  return '£' + p.toFixed(2);
}

Object.assign(window, { CATEGORIES, ITEMS_BY_ID, sizeLabel, formatPrice });

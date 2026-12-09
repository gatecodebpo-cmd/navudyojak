const A = '/assets/';
const G = '/assets/gallery/';

export type Machine = {
  id: string;
  chip: string;
  name: string;
  price: number;
  headline: [string, string];
  desc: string;
  tags: string[];
  url: string;
  images: string[];
};

export const machines: Machine[] = [
  { id: 'pen', chip: 'Pen making', name: 'Use and Throw Pen Making Machine', price: 40000,
    headline: ['Everyday pens.', 'Made by you.'],
    desc: 'Assemble use-and-throw ball pens for schools, offices and shops.',
    tags: ['Home-based', 'Training support', 'Stationery'], url: 'throw-pen-making-machine.php',
    images: [A + 'pen-machine2.webp', A + 'throw_pen.webp', A + 'pen-machine3.webp', G + 'pen-2.jpg'] },
  { id: 'hairband', chip: 'Hairbands', name: 'Hairband Making Machine', price: 42500,
    headline: ['Colourful work.', 'Simple to learn.'],
    desc: 'Cut rubber tubing into hairbands in many colours, for retail and wholesale.',
    tags: ['Home-based', 'Training support', 'Accessories'], url: 'hairband-making-machine.php',
    images: [A + 'hairband_product1.webp', A + 'hairband_product3.webp', G + 'hairband-1.jpg', G + 'hairband-3.jpg'] },
  { id: 'round-wick', chip: 'Round wicks', name: 'Round Cotton Wick Machine', price: 48500,
    headline: ['Small in size.', 'Full of possibility.'],
    desc: 'Make round cotton wicks for everyday puja needs — a product homes buy every day.',
    tags: ['Home-based', 'Training support', 'Puja essentials'], url: 'round-cotton-wick-machine.php',
    images: [A + 'cotton-machine2.webp', G + 'round-cotton-wick-1.jpg', G + 'round-cotton-wick-2.jpg', G + 'round-cotton-wick-3.jpg'] },
  { id: 'sanitary', chip: 'Sanitary pads', name: 'Sanitary Pad Making Machine', price: 80000,
    headline: ['A purposeful product.', 'A meaningful start.'],
    desc: 'Make sanitary pads for women in your community.',
    tags: ['Home-based', 'Training support', 'Personal care'], url: 'sanitary-pad-making-machine.php',
    images: [A + 'sanitory_pad.webp', A + 'sanitory_pad1.webp', G + 'sanitary-2.jpg', G + 'sanitary-3.jpg'] },
  { id: 'velvet', chip: 'Velvet pencils', name: 'Velvet Pencil Machine', price: 82000,
    headline: ['Bright colours.', 'Creative work.'],
    desc: 'Give pencils a colourful velvet finish — popular with children and schools.',
    tags: ['Home-based', 'Training support', 'Stationery'], url: 'velvet-pencil-machine.php',
    images: [A + 'Velvet-pencil-machine.webp', A + 'Velvet-pencil-machine1.webp', A + 'Velvet-pencil-machine2.webp'] },
  { id: 'long-wick', chip: 'Long wicks', name: 'Long Wick Cotton Machine', price: 88000,
    headline: ['A daily need.', 'A steady craft.'],
    desc: 'Make long cotton wicks for diyas and lamps.',
    tags: ['Home-based', 'Training support', 'Puja essentials'], url: 'long-wick-cotton-machine.php',
    images: [G + 'cotton-wick-1.jpg', A + 'long_cotton_product1.webp', G + 'cotton-wick-2.jpg', G + 'cotton-wick-3.jpg'] },
  { id: 'slice-supari', chip: 'Slice supari', name: 'Slice Supari Cutting Machine', price: 138000,
    headline: ['A precise cut.', 'A familiar product.'],
    desc: 'Cut whole supari into thin, even slices.',
    tags: ['Small workshop', 'Training support', 'Supari'], url: 'slice-supari-cutting-machine.php',
    images: [A + 'supari_cutting.webp', G + 'supari-1.jpg', G + 'supari-2.jpg', G + 'supari-3.jpg'] },
  { id: 'water-filter', chip: 'Water filters', name: 'Water Filter Candle Making Machine', price: 240000,
    headline: ['Clean water.', 'Steady demand.'],
    desc: 'Make filter candles for water purifiers and RO systems.',
    tags: ['Small workshop', 'Training support', 'Household'], url: 'water-filter-candle-making-machine.php',
    images: [A + 'water_filter.webp', G + 'water_filter1.webp', A + 'water_filter3.webp', A + 'water_filter4.webp'] },
  { id: 'diamond-supari', chip: 'Diamond supari', name: 'Diamond Supari Cutting Machine', price: 350000,
    headline: ['Fine pieces.', 'A bigger step.'],
    desc: 'Cut supari into small, diamond-shaped pieces.',
    tags: ['Small workshop', 'Training support', 'Supari'], url: 'diamand-supari-cutting-machine.php',
    images: [A + 'diamand-cutting-machine-product2.webp', A + 'diamand-cutting-machine-product1.webp', G + 'supari-3.jpg'] },
];

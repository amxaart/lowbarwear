/**
 * Lowbarwear Product Catalog
 * --------------------------------------------------------------------------
 * Edit this single file to update products, pricing, swatches, images,
 * and Printify Pop-Up checkout links without touching any UI components.
 *
 * Image assets live in: /src/assets/images/
 * To swap a photo, place your file inside /src/assets/images/ and update
 * the path string in the product's `images` array below.
 */

export const CATEGORIES = ['All', 'T-Shirts', 'Hoodies', 'Jackets', 'Accessories'];

export const COLOR_LABELS = {
  '#070506': 'Obsidian Black',
  '#2D2C2E': 'Washed Charcoal',
  '#554541': 'Warm Espresso',
  '#6E5C57': 'Muted Umber',
  '#A96448': 'Terracotta Rust',
  '#8C9096': 'Slate Heather',
  '#C8CDD2': 'Cool Stone',
  '#E3E7EB': 'Chalk Gray',
  '#EAE3D8': 'Raw Canvas',
  '#3A3735': 'Graphite',
};

export function getColorLabel(hex) {
  return COLOR_LABELS[hex?.toUpperCase?.()] || COLOR_LABELS[hex] || hex;
}

export function formatPrice(price, currency = 'USD') {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(price);
  } catch {
    return `$${price}`;
  }
}

export const products = [
  {
    id: 'lw-espresso-boxy-hoodie',
    title: 'Boxy Fleece Hoodie',
    category: 'Hoodies',
    price: 118,
    currency: 'USD',
    description:
      'Cut in a relaxed drop-shoulder silhouette from 480gsm brushed organic cotton fleece. Engineered with a structured double-layer hood, concealed kangaroo seam pockets, and heavyweight ribbed trims that hold their shape wash after wash.',
    material: '100% Organic Cotton · 480gsm Brushed Fleece',
    fit: 'Boxy, slightly cropped waist',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#554541', '#070506', '#8C9096'],
    images: [
      '/src/assets/images/lowbar_espresso_hoodie_1798460610675.jpg',
    ],
    featured: true,
    checkoutUrl: 'https://lowbarwear.printify.me/product/boxy-fleece-hoodie',
  },
  {
    id: 'lw-heavyweight-boxy-tee',
    title: 'Heavyweight Boxy Tee',
    category: 'T-Shirts',
    price: 48,
    currency: 'USD',
    description:
      'Our foundational daily tee knitted from dense 300gsm dry-hand jersey cotton. Enzyme garment-washed for a lived-in charcoal patina, finished with a wide 2.5cm mock-rib collar and reinforced double-needle hems.',
    material: '100% Combed Cotton · 300gsm Dry Jersey',
    fit: 'Relaxed boxy drape',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#2D2C2E', '#E3E7EB', '#A96448'],
    images: [
      '/src/assets/images/lowbar_heavyweight_tee_1798460610725.jpg',
    ],
    featured: true,
    checkoutUrl: 'https://lowbarwear.printify.me/product/heavyweight-boxy-tee',
  },
  {
    id: 'lw-cropped-field-jacket',
    title: 'Matte Utility Field Jacket',
    category: 'Jackets',
    price: 168,
    currency: 'USD',
    description:
      'Architectural cropped outerwear tailored from water-repellent matte cotton-nylon twill. Features a clean stand collar, concealed snap storm placket, dual chest flap pockets, and articulated sleeve paneling for effortless layering.',
    material: '68% Cotton, 32% Recycled Nylon Twill',
    fit: 'Structured regular fit',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#070506', '#554541', '#3A3735'],
    images: [
      '/src/assets/images/lowbar_field_jacket_1798460611644.jpg',
    ],
    featured: true,
    checkoutUrl: 'https://lowbarwear.printify.me/product/matte-utility-field-jacket',
  },
  {
    id: 'lw-terracotta-studio-tee',
    title: 'Studio Ribbed Crew Tee',
    category: 'T-Shirts',
    price: 52,
    currency: 'USD',
    description:
      'A garment-dyed essential in our signature muted terracotta tone. Crafted from heavyweight ring-spun cotton with a crisp structured neckline and balanced sleeve length designed to wear solo or underneath outerwear.',
    material: '100% Ring-Spun Cotton · 285gsm Jersey',
    fit: 'Relaxed true-to-size',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#A96448', '#070506', '#EAE3D8'],
    images: [
      '/src/assets/images/lowbar_terracotta_tee_1798460611462.jpg',
    ],
    featured: false,
    checkoutUrl: 'https://lowbarwear.printify.me/product/studio-ribbed-crew-tee',
  },
  {
    id: 'lw-slate-zip-hoodie',
    title: 'Two-Way Zip Hoodie',
    category: 'Hoodies',
    price: 128,
    currency: 'USD',
    description:
      'Constructed from hefty 460gsm loop-back French terry with a matte brushed steel two-way zipper for adjustable drape. Detailed with clean welt pockets, dropped shoulders, and double-layered hood architecture.',
    material: '100% Cotton · 460gsm Loop-Back Terry',
    fit: 'Oversized boxy cut',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#8C9096', '#070506', '#554541'],
    images: [
      '/src/assets/images/lowbar_zip_hoodie_1798460612862.jpg',
    ],
    featured: false,
    checkoutUrl: 'https://lowbarwear.printify.me/product/two-way-zip-hoodie',
  },
  {
    id: 'lw-canvas-tote-cap-set',
    title: 'Structured Canvas Tote & Cap',
    category: 'Accessories',
    price: 64,
    currency: 'USD',
    description:
      'Daily carry pairing crafted from heavy 16oz unbleached organic cotton canvas. Includes a gusseted box tote with reinforced charcoal webbing straps and an unstructured six-panel tonal dad cap with brushed metal clasp.',
    material: '16oz Organic Cotton Canvas · Charcoal Webbing',
    fit: 'One Size · Adjustable strap cap',
    sizes: ['One Size'],
    colors: ['#EAE3D8', '#3A3735', '#554541'],
    images: [
      '/src/assets/images/lowbar_canvas_tote_1798460612545.jpg',
    ],
    featured: false,
    checkoutUrl: 'https://lowbarwear.printify.me/product/structured-canvas-tote-cap',
  },
];

export default products;

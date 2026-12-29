/**
 * The whole film as data. Frames are absolute (30 fps); positions inside the
 * phone are in screenshot pixels (1080 x 2408), so taps land on real buttons.
 */
export const FPS = 30;
export const DURATION = 1250;

/** Frames where the selling chapter (deep green) starts and ends. */
export const SELL = { from: 838, to: 1044 };
export const OUTRO = 1128;

export type LayerId =
  | "feed" | "pots" | "filters" | "feedBack" | "marketplace"
  | "nursery" | "post" | "cart" | "photos" | "ai" | "care";

/** Each layer covers the previous one from `at`, the way the app would show it. */
export const LAYERS: { id: LayerId; at: number; enter: "none" | "fade" | "push" | "pop" }[] = [
  { id: "feed", at: 0, enter: "none" },
  { id: "pots", at: 158, enter: "fade" },
  { id: "filters", at: 236, enter: "push" },
  { id: "feedBack", at: 312, enter: "pop" },
  { id: "marketplace", at: 340, enter: "fade" },
  { id: "nursery", at: 412, enter: "push" },
  { id: "post", at: 520, enter: "push" },
  { id: "cart", at: 762, enter: "push" },
  { id: "photos", at: SELL.from, enter: "fade" },
  { id: "ai", at: 924, enter: "push" },
  { id: "care", at: SELL.to, enter: "fade" }
];

export const TAPS: { at: number; x: number; y: number }[] = [
  { at: 152, x: 692, y: 590 }, // Pots chip
  { at: 230, x: 960, y: 425 }, // filter icon
  { at: 306, x: 795, y: 2176 }, // Apply
  { at: 334, x: 536, y: 2170 }, // Marketplace tab
  { at: 406, x: 420, y: 300 }, // Orchid House
  { at: 514, x: 277, y: 641 }, // Dendrobium post
  { at: 688, x: 792, y: 1078 }, // Seller tab
  { at: 918, x: 878, y: 2176 } // Next
];

/** Scroll positions measured between overlapping screenshots. */
export const SCROLL = {
  nursery: { from: 442, to: 484, px: 1886 },
  specs: { from: 588, to: 622, px: 864 },
  sellerTab: { from: 694, to: 712, px: 558 }
};

/** Camera: screenshot point (fx, fy) sits at stage point (px, py) at scale s. */
export type Cam = { at: number; px: number; py: number; fx: number; fy: number; s: number; tilt: number };
const REST = { px: 1390, py: 540, fx: 540, fy: 1204, s: 0.392, tilt: 0 };
export const CAMERA: Cam[] = [
  { at: 0, ...REST, py: 1700, tilt: -14 },
  { at: 62, ...REST, tilt: -8 },
  { at: 100, ...REST, tilt: -8 },
  { at: 130, ...REST, s: 0.56, fy: 850 },
  { at: 226, ...REST, s: 0.56, fy: 850 },
  { at: 256, ...REST },
  { at: 338, ...REST },
  { at: 364, ...REST, s: 0.54, fy: 820 },
  { at: 408, ...REST, s: 0.54, fy: 820 },
  { at: 436, ...REST },
  { at: 514, ...REST },
  { at: 548, ...REST, s: 0.58, fy: 780 },
  { at: 584, ...REST, s: 0.58, fy: 780 },
  { at: 624, ...REST, s: 0.54, fy: 1100 },
  { at: 748, ...REST, s: 0.54, fy: 1100 },
  { at: 780, ...REST },
  { at: 826, ...REST },
  { at: 862, ...REST, px: 530 },
  { at: 926, ...REST, px: 530 },
  { at: 962, ...REST, px: 530, s: 0.6, fy: 1230 },
  { at: 1032, ...REST, px: 530, s: 0.6, fy: 1230 },
  { at: 1068, ...REST },
  { at: 1112, ...REST },
  { at: 1142, ...REST, py: 1720, tilt: 8 }
];

export const CAPTIONS: { from: number; to: number; en: string; bn: string }[] = [
  { from: 106, to: 160, en: "Browse plants\nnear you", bn: "কাছের নার্সারির গাছ খুঁজুন" },
  { from: 162, to: 238, en: "Pots, seeds\nand sets too", bn: "টব, বীজ আর সেট" },
  { from: 240, to: 338, en: "Filter by\ntype, area\nand price", bn: "ধরন, এলাকা আর দামে ফিল্টার" },
  { from: 342, to: 414, en: "Nurseries,\nnearest first", bn: "কাছের নার্সারি আগে" },
  { from: 418, to: 522, en: "A nursery’s\nwhole gallery", bn: "নার্সারির পুরো গ্যালারি" },
  { from: 526, to: 594, en: "Every post,\nup close", bn: "প্রতিটি পোস্ট কাছ থেকে দেখুন" },
  { from: 598, to: 690, en: "The details\nthat matter", bn: "দরকারি সব তথ্য এক জায়গায়" },
  { from: 694, to: 760, en: "Know who\nyou buy from", bn: "বিক্রেতাকে জানুন" },
  { from: 764, to: 834, en: "One cart,\nsplit by seller", bn: "এক কার্টে সব কেনাকাটা" },
  { from: 850, to: 926, en: "List a plant\nin three steps", bn: "তিন ধাপে পোস্ট করুন" },
  { from: 930, to: 1040, en: "AI names\nyour plant", bn: "এআই চিনে নেয় আপনার গাছ" },
  { from: 1056, to: 1126, en: "Never forget\nto water", bn: "পানি দিতে আর ভুলবেন না" }
];

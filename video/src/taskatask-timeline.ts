import type { Layer, Tap } from "./Phone";
import type { Cam } from "./timeline";

/**
 * The TaskaTask film as data. Frames are absolute (30 fps); positions inside the
 * phone are in screenshot pixels (1080 x 2408), read off the running app.
 */
export const FPS = 30;
export const DURATION = 1270;

/** Frames where the on-site chapter (navy) starts and ends. */
export const FIELD = { from: 540, to: 806 };
export const OUTRO = 1160;

export type LayerId =
  | "dashboard" | "calendar" | "dashboardBack" | "tasks" | "details" | "cost" | "detailsBack"
  | "execution" | "location" | "parking" | "templates" | "template" | "chats" | "chat"
  | "assistant" | "answer";

export const LAYERS: Layer<LayerId>[] = [
  { id: "dashboard", at: 0, enter: "none" },
  { id: "calendar", at: 158, enter: "push" },
  { id: "dashboardBack", at: 230, enter: "pop" },
  { id: "tasks", at: 256, enter: "push" },
  { id: "details", at: 326, enter: "push" },
  { id: "cost", at: 388, enter: "fade" },
  { id: "detailsBack", at: 448, enter: "fade" },
  { id: "execution", at: FIELD.from, enter: "fade" },
  { id: "location", at: 672, enter: "fade" },
  { id: "parking", at: 738, enter: "push" },
  { id: "templates", at: FIELD.to, enter: "fade" },
  { id: "template", at: 862, enter: "push" },
  { id: "chats", at: 920, enter: "fade" },
  { id: "chat", at: 966, enter: "push" },
  { id: "assistant", at: 1032, enter: "fade" },
  { id: "answer", at: 1088, enter: "fade" }
];

export const TAPS: Tap[] = [
  { at: 152, x: 796, y: 810 }, // Calendar card
  { at: 224, x: 179, y: 267 }, // Dashboard breadcrumb
  { at: 250, x: 796, y: 1111 }, // Tasks card
  { at: 320, x: 540, y: 925 }, // Service rooftop unit 2
  { at: 382, x: 231, y: 1943 }, // Task Cost
  { at: 732, x: 290, y: 2200 }, // Parking card
  { at: 856, x: 290, y: 1000 }, // HVAC service visit
  { at: 960, x: 540, y: 735 }, // Cedar Court Crew
  { at: 1082, x: 335, y: 932 } // Show my projects
];

/** Measured between the two overlapping captures of the task card. */
export const SCROLL = { from: 460, to: 500, px: 828 };
/** Swipe from step one to step two. */
export const STEP = { from: 604, to: 622 };
/** The assistant's sheet rising, then its reply appearing. */
export const SHEET = { from: 1042, to: 1062 };
export const REPLY = 1106;

const REST = { px: 1390, py: 540, fx: 540, fy: 1204, s: 0.392, tilt: 0 };
const SITE = { ...REST, px: 530 };
export const CAMERA: Cam[] = [
  { at: 0, ...REST, py: 1700, tilt: -14 },
  { at: 62, ...REST, tilt: -8 },
  { at: 100, ...REST, tilt: -8 },
  { at: 130, ...REST, s: 0.54, fy: 900 },
  { at: 150, ...REST, s: 0.54, fy: 900 },
  { at: 186, ...REST, s: 0.54, fy: 1000 },
  { at: 218, ...REST, s: 0.54, fy: 1000 },
  { at: 244, ...REST },
  { at: 256, ...REST },
  { at: 284, ...REST, s: 0.58, fy: 1080 },
  { at: 316, ...REST, s: 0.58, fy: 1080 },
  { at: 346, ...REST },
  { at: 380, ...REST },
  { at: 410, ...REST, s: 0.58, fy: 1170 },
  { at: 440, ...REST, s: 0.58, fy: 1170 },
  { at: 466, ...REST, s: 0.48 },
  { at: 496, ...REST, s: 0.56, fy: 1450 },
  { at: 532, ...REST, s: 0.56, fy: 1450 },
  { at: 566, ...SITE },
  { at: 594, ...SITE, s: 0.52, fy: 1300 },
  { at: 660, ...SITE, s: 0.52, fy: 1300 },
  { at: 686, ...SITE },
  { at: 732, ...SITE },
  { at: 764, ...SITE, s: 0.54, fy: 1250 },
  { at: 798, ...SITE, s: 0.54, fy: 1250 },
  { at: 832, ...REST },
  { at: 862, ...REST },
  { at: 888, ...REST, s: 0.52, fy: 1250 },
  { at: 912, ...REST, s: 0.52, fy: 1250 },
  { at: 936, ...REST },
  { at: 968, ...REST },
  { at: 992, ...REST, s: 0.54, fy: 1350 },
  { at: 1026, ...REST, s: 0.54, fy: 1350 },
  { at: 1050, ...REST },
  { at: 1078, ...REST, s: 0.56, fy: 1020 },
  { at: 1146, ...REST, s: 0.56, fy: 1020 },
  { at: 1174, ...REST, py: 1720, tilt: 8 }
];

export const CAPTIONS: { from: number; to: number; title: string; note: string }[] = [
  { from: 108, to: 158, title: "Everything,\nwith a count", note: "Tasks, chats, places and people\non one dashboard" },
  { from: 162, to: 230, title: "The day,\nhour by hour", note: "Tasks and appointments\nshare one grid" },
  { from: 260, to: 324, title: "Who, when\nand how far", note: "The task list,\nquick to scan" },
  { from: 330, to: 386, title: "The whole job\non one card", note: "Place, people, deadline\nand your own fields" },
  { from: 392, to: 446, title: "Costs stay\nwith the task", note: "Estimates, quotes\nand invoices" },
  { from: 454, to: 536, title: "The steps\ncome attached", note: "A saved process\ntravels with the task" },
  { from: 556, to: 668, title: "One step\nat a time", note: "Each with its own timer\nand photos" },
  { from: 676, to: 736, title: "Know the\nplace first", note: "Hours, parking, access\nand who is responsible" },
  { from: 742, to: 800, title: "Park in the\nright spot", note: "Free or paid, pinned\non a satellite map" },
  { from: 820, to: 916, title: "Set it up once,\nuse it again", note: "Templates carry\nthe fields and the steps" },
  { from: 924, to: 1028, title: "Talk next\nto the work", note: "General, project\nand task chats" },
  { from: 1040, to: 1150, title: "Or just\nask for it", note: "An assistant that answers\nfrom your own projects" }
];

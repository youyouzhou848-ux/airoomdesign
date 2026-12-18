// Public billing terms shared by the studio, pricing pages and server.
// Keep payment provider identifiers in waffo-products.ts.
export const ROOM_RENDER_CREDITS = 10;
export const ROOM_TRIAL = { enabled: true, credits: ROOM_RENDER_CREDITS, validDays: 30 };
export const ROOM_PACK_DAYS = 365;

export const ROOM_PACKS = {
  "starter-pack": { name: "Starter Pack", priceUsd: 14.9, credits: 280 },
  "standard-pack": { name: "Standard Pack", priceUsd: 39.9, credits: 960 },
  "pro-pack": { name: "Pro Studio Pack", priceUsd: 99.9, credits: 2850 },
} as const;

export type RoomPack = (typeof ROOM_PACKS)[keyof typeof ROOM_PACKS];
export type RoomPackKey = keyof typeof ROOM_PACKS;

export function roomUnitPrice(pack: RoomPack): number {
  const renders = Math.max(1, Math.floor(pack.credits / ROOM_RENDER_CREDITS));
  return pack.priceUsd / renders;
}

export function roomOffer(pack: RoomPack) {
  const renders = Math.floor(pack.credits / ROOM_RENDER_CREDITS);
  const price = `$${pack.priceUsd.toFixed(2)}`;
  const perRender = `$${roomUnitPrice(pack).toFixed(2)}`;
  const summary = `${price} for ${renders} renders (${pack.credits.toLocaleString("en-US")} credits)`;
  return { renders, price, perRender, summary };
}

export function roomSavingsPercent(pack: RoomPack): number {
  const starterUnit = roomUnitPrice(ROOM_PACKS["starter-pack"]);
  const packUnit = roomUnitPrice(pack);
  if (starterUnit <= 0 || packUnit >= starterUnit) return 0;
  return Math.round((1 - packUnit / starterUnit) * 100);
}

const ALL_PACKS = Object.values(ROOM_PACKS);

export const ROOM_PRICE_BOUNDS = {
  lowPrice: Math.min(...ALL_PACKS.map((p) => p.priceUsd)).toFixed(2),
  highPrice: Math.max(...ALL_PACKS.map((p) => p.priceUsd)).toFixed(2),
  offerCount: ALL_PACKS.length,
};

export const STARTER_OFFER = roomOffer(ROOM_PACKS["starter-pack"]);
export const PRO_OFFER = roomOffer(ROOM_PACKS["pro-pack"]);
export const PACK_SUMMARY =
  ALL_PACKS.map((pack) => `${pack.name} · ${roomOffer(pack).summary}`).join(". ") + ".";
export const RENDER_COST = `${ROOM_RENDER_CREDITS} credits per render`;
export const TRIAL_RENDERS = ROOM_TRIAL.enabled
  ? Math.floor(ROOM_TRIAL.credits / ROOM_RENDER_CREDITS)
  : 0;
export const TRIAL_TERMS = ROOM_TRIAL.enabled
  ? `New users get ${TRIAL_RENDERS} free trial render (${ROOM_TRIAL.credits} credits, valid for ${ROOM_TRIAL.validDays} days) on their first generation request.`
  : "";

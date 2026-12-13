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

type RoomPack = (typeof ROOM_PACKS)[keyof typeof ROOM_PACKS];

export function roomOffer(pack: RoomPack) {
  const renders = Math.floor(pack.credits / ROOM_RENDER_CREDITS);
  const price = `$${pack.priceUsd.toFixed(2)}`;
  const perRender = `$${(pack.priceUsd / renders).toFixed(2)}`;
  const summary = `${price} for ${renders} renders (${pack.credits.toLocaleString("en-US")} credits)`;
  return { renders, price, perRender, summary };
}

export const STARTER_OFFER = roomOffer(ROOM_PACKS["starter-pack"]);
export const PACK_SUMMARY = Object.values(ROOM_PACKS)
  .map((pack) => `${pack.name} · ${roomOffer(pack).summary}`)
  .join(". ") + ".";
export const RENDER_COST = `${ROOM_RENDER_CREDITS} credits per render`;
export const TRIAL_TERMS = ROOM_TRIAL.enabled
  ? `New users get one free render (${ROOM_TRIAL.credits} credits, valid for ${ROOM_TRIAL.validDays} days) on their first generation request.`
  : "";

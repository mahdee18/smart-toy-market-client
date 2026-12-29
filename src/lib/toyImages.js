 export const CATEGORY_FALLBACK_IMAGES = {
  robotics:
    "https://images.unsplash.com/photo-1563207153-f403bf289096?auto=format&fit=crop&w=1000&q=85",
  engineering:
    "https://images.unsplash.com/photo-1527689638836-411945a2b57c?auto=format&fit=crop&w=1000&q=85",
  math:
    "https://images.unsplash.com/photo-1548690596-f1722c190938?auto=format&fit=crop&w=1000&q=85",
  logic:
    "https://images.unsplash.com/photo-1524086496832-aa348741b7b9?auto=format&fit=crop&w=1000&q=85",
  language:
    "https://images.unsplash.com/photo-1575364289437-fb1479d52732?auto=format&fit=crop&w=1000&q=85",
  blocks:
    "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1000&q=85",
  vehicle:
    "https://images.unsplash.com/photo-1676955597397-26afdbdeb94f?auto=format&fit=crop&w=1000&q=85",
  science:
    "https://images.unsplash.com/photo-1695977722751-c2e0e5605614?auto=format&fit=crop&w=1000&q=85",
  default:
    "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1000&q=85",
};

export function getToyFallbackImage(category = "") {
  const key = String(category).toLowerCase();
  if (key.includes("robot") || key.includes("tech") || key.includes("ai"))
    return CATEGORY_FALLBACK_IMAGES.robotics;
  if (key.includes("eng") || key.includes("build") || key.includes("mech"))
    return CATEGORY_FALLBACK_IMAGES.engineering;
  if (key.includes("math") || key.includes("count") || key.includes("num"))
    return CATEGORY_FALLBACK_IMAGES.math;
  if (key.includes("puzzle") || key.includes("logic") || key.includes("cube"))
    return CATEGORY_FALLBACK_IMAGES.logic;
  if (key.includes("lang") || key.includes("word") || key.includes("alpha"))
    return CATEGORY_FALLBACK_IMAGES.language;
  if (key.includes("block") || key.includes("lego") || key.includes("brick"))
    return CATEGORY_FALLBACK_IMAGES.blocks;
  if (key.includes("car") || key.includes("truck") || key.includes("plane") || key.includes("train"))
    return CATEGORY_FALLBACK_IMAGES.vehicle;
  if (key.includes("sci") || key.includes("stem") || key.includes("space"))
    return CATEGORY_FALLBACK_IMAGES.science;
  return CATEGORY_FALLBACK_IMAGES.default;
}
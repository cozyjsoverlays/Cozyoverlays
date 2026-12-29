/**
 * Packs that are the same design with another animal or another colour.
 *
 * Every pack keeps its own page and its own Etsy listing. A family only says
 * that they belong together, so the shop shows one card with a choice on it
 * instead of a row of cards that look alike.
 *
 * To add a pack: put its slug and a label in the right family.
 */

export interface FamilyMember {
  slug: string;
  /** "Wolf", "Ice blue": shown next to the choice. */
  label: string;
  /** Emoji for a character, or the CSS colours of a colour version. */
  swatch: string;
}

export interface PackFamily {
  id: string;
  name: string;
  kind: "character" | "color";
  /** The bundle that holds every pack of this family. */
  bundle?: string;
  members: FamilyMember[];
}

const ICON = {
  axolotl: ["Axolotl", "🌸"],
  bat: ["Bat", "🦇"],
  bear: ["Bear", "🐻"],
  bunny: ["Bunny", "🐰"],
  calico: ["Calico cat", "😺"],
  capybara: ["Capybara", "🍊"],
  cat: ["Cat", "🐱"],
  blackCat: ["Black cat", "🐈‍⬛"],
  corgi: ["Corgi", "🐕"],
  crow: ["Crow", "🐦‍⬛"],
  dog: ["Dog", "🐶"],
  dragon: ["Dragon", "🐲"],
  fox: ["Fox", "🦊"],
  frog: ["Frog", "🐸"],
  ghost: ["Ghost", "👻"],
  koala: ["Koala", "🐨"],
  monkey: ["Monkey", "🐵"],
  otter: ["Otter", "🦦"],
  owl: ["Owl", "🦉"],
  panda: ["Panda", "🐼"],
  polarBear: ["Polar bear", "🐻‍❄️"],
  raccoon: ["Raccoon", "🦝"],
  raven: ["Raven", "🐦‍⬛"],
  reaper: ["Reaper", "💀"],
  redPanda: ["Red panda", "🐾"],
  snake: ["Snake", "🐍"],
  swan: ["Swan", "🦢"],
  tabby: ["Orange tabby", "🐈"],
  tiger: ["Tiger", "🐯"],
  turtle: ["Turtle", "🐢"],
  wolf: ["Wolf", "🐺"],
} as const;

type Animal = keyof typeof ICON;

function characters(
  id: string,
  name: string,
  packs: Array<[Animal, string]>,
  bundle?: string,
): PackFamily {
  return {
    id,
    name,
    kind: "character",
    bundle,
    members: packs.map(([animal, slug]) => ({
      slug,
      label: ICON[animal][0],
      swatch: ICON[animal][1],
    })),
  };
}

function colors(id: string, name: string, packs: Array<[string, string, string]>): PackFamily {
  return {
    id,
    name,
    kind: "color",
    members: packs.map(([label, swatch, slug]) => ({ slug, label, swatch })),
  };
}

export const FAMILIES: PackFamily[] = [
  // The five-pack styles, each also sold as one bundle.
  characters(
    "neon-drip",
    "Neon Drip",
    [
      ["bunny", "neon-drip-bunny-animated-twitch-overlay-package"],
      ["cat", "neon-drip-cat-animated-twitch-overlay-package"],
      ["fox", "neon-drip-fox-animated-twitch-overlay-package"],
      ["panda", "neon-drip-panda-animated-twitch-overlay-package"],
      ["wolf", "neon-drip-wolf-animated-twitch-overlay-package"],
    ],
    "neon-drip-mega-bundle",
  ),
  characters(
    "sakura-ink",
    "Sakura Ink",
    [
      ["fox", "white-fox-sakura-animated-twitch-overlay-package"],
      ["wolf", "wolf-sakura-animated-twitch-overlay-package"],
      ["cat", "white-cat-sakura-animated-twitch-overlay-package"],
      ["dragon", "black-dragon-sakura-animated-twitch-overlay-package"],
      ["bear", "bear-sakura-animated-twitch-overlay-package"],
    ],
    "sakura-ink-mega-bundle",
  ),
  characters(
    "neon",
    "Neon Purple & Lime",
    [
      ["cat", "neon-cat-animated-twitch-overlay-package"],
      ["crow", "neon-crow-animated-twitch-overlay-package"],
      ["fox", "neon-fox-animated-twitch-overlay-package"],
      ["snake", "neon-snake-animated-twitch-overlay-package"],
      ["wolf", "neon-wolf-animated-twitch-overlay-package"],
    ],
    "neon-purple-lime-mega-bundle",
  ),
  characters(
    "aura-throne",
    "Aura Throne",
    [
      ["dragon", "dragon-aura-throne-animated-twitch-overlay-package"],
      ["wolf", "wolf-throne-animated-twitch-overlay-package"],
      ["fox", "kitsune-aura-throne-animated-twitch-overlay-package"],
      ["cat", "cat-aura-throne-animated-twitch-overlay-package"],
      ["bear", "bear-aura-throne-animated-twitch-overlay-package"],
    ],
    "aura-throne-mega-bundle",
  ),

  // Sakura
  characters("sakura-blossom", "Sakura Blossom", [
    ["dragon", "dragon-sakura-animated-stream-package"],
    ["panda", "blossom-panda-animated-stream-package-for-twitch-overlay-you"],
    ["wolf", "blossom-wolf-animated-stream-package"],
    ["cat", "sakura-cat-animated-stream-package"],
    ["fox", "blossom-fox-animated-stream-overlay-pack"],
  ]),
  colors("cherry-blossom-ink", "Cherry Blossom Ink", [
    ["Sakura pink", "#f7a8c4", "animated-cherry-blossom-stream-overlay-package"],
    ["Ice blue", "#8fd0ee", "animated-cherry-blossom-stream-overlay-package-with-ice-blue"],
    ["Matcha", "#9cc58a", "animated-cherry-blossom-stream-overlay-package-with-matcha"],
  ]),
  characters("sakura-ink-room", "Sakura Ink Room", [
    ["wolf", "wolf-overlay-animated-stream-package"],
    ["cat", "cat-overlay-animated-stream-package"],
    ["fox", "fox-overlay-animated-stream-package"],
    ["otter", "otter-overlay-animated-stream-package"],
    ["redPanda", "red-panda-overlay-animated-stream-package"],
    ["dog", "akita-inu-dog-overlay-animated-stream-package"],
  ]),
  characters("sakura-setup", "Sakura Setup", [
    ["wolf", "sakura-wolf-setup-animated-stream-package-for-twitch-overlay"],
    ["cat", "sakura-setup-cat-animated-stream-package"],
    ["fox", "sakura-fox-setup-animated-stream-package"],
    ["bunny", "sakura-setup-bunny-animated-stream-package"],
  ]),
  characters("sakura-moon-setup", "Sakura Moon Setup", [
    ["cat", "cat-sakura-moon-setup-animated-stream-pack"],
    ["wolf", "wolf-sakura-moon-setup-animated-stream-pack"],
    ["panda", "panda-room-setup-animated-stream-pack"],
  ]),
  characters("sakura-anime", "Pink Cherry Blossom", [
    ["wolf", "pink-cherry-blossom-black-wolf-animated-stream-overlay-pack-"],
    ["cat", "sakura-cat-animated-stream-overlay-pack-twitchyoutubekick"],
    ["panda", "sakura-panda-animated-stream-overlay-pack-twitchyoutubekick"],
  ]),

  // Night, forest and seasons
  characters("forest-magic", "Forest Magic", [
    ["cat", "cat-forest-animated-stream-package"],
    ["otter", "otter-forest-magic-animated-stream-package"],
    ["wolf", "wolf-night-forest-animated-stream-package"],
    ["fox", "fox-forest-magic-animated-stream-package"],
    ["raccoon", "raccoon-forest-magic-animated-stream-package"],
    ["raven", "moonlit-raven-animated-stream-package"],
    ["bear", "starry-forest-bear-overlay-animated-stream-package-panda"],
    ["dragon", "starry-forest-dragon-overlay-animated-stream-package-twitch-"],
    ["reaper", "starry-forest-reaper-overlay-animated-stream-package-twitch-"],
    ["frog", "frog-forest-magic-animated-stream-package"],
    ["turtle", "turtle-forest-magic-animated-stream-package"],
    ["swan", "swan-forest-magic-animated-stream-package"],
    ["ghost", "ghost-forest-magic-animated-stream-package"],
  ]),
  colors("forest-wolf", "Forest Wolf", [
    ["Green", "#3f9d6b", "forest-wolf-animated-stream-package-for-twitch-overlay-youtu"],
    ["Purple", "#8a5bd0", "forest-wolf-animated-stream-package-purple-twitch-overlay-yo"],
  ]),
  characters("spooky-raven", "Spooky Raven Forest", [
    ["raven", "spooky-raven-twitch-animated-stream-package"],
    ["wolf", "spooky-raven-wolf-animated-stream-package"],
    ["cat", "spooky-raven-cat-animated-stream-package"],
    ["fox", "spooky-raven-fox-animated-stream-package"],
    ["dragon", "spooky-raven-dragon-animated-stream-package"],
    ["otter", "animated-stream-pack-raven"],
    ["raccoon", "spooky-raccoon-raven-animated-stream-package"],
    ["frog", "spooky-frog-raven-animated-stream-package"],
  ]),
  characters("lofi-sunset", "Lofi Sunset", [
    ["panda", "lofi-sunset-panda-overlay-animated-stream-package-cozy"],
    ["wolf", "lofi-sunset-wolf-overlay-animated-stream-package"],
    ["cat", "lofi-sunset-orange-cat-overlay-animated-stream-package"],
    ["otter", "lofi-sunset-otter-overlay-animated-stream-package"],
    ["raccoon", "lofi-sunset-raccoon-overlay-animated-stream-package-cozy"],
    ["dog", "lofi-sunset-dog-shiba-overlay-animated-stream-package-cozy"],
  ]),
  characters("train-sunset", "Train Sunset", [
    ["panda", "train-sunset-panda-overlay-animated-stream-package-for-twitc"],
    ["cat", "cat-train-lofi-animated-stream-pack"],
    ["wolf", "wolf-train-lofi-animated-stream-pack"],
    ["fox", "train-sunset-fox-overlay-animated-stream-package-for-twitch-"],
    ["otter", "train-sunset-otter-overlay-animated-stream-package"],
    ["bunny", "train-sunset-rabbit-overlay-animated-stream-package"],
    ["dog", "train-sunset-dog-overlay-animated-stream-package-for-twitch-"],
    ["monkey", "train-sunset-monkey-overlay-animated-stream-package"],
  ]),
  characters("under-sea", "Under Sea Room", [
    ["otter", "otter-under-sea-room-animated-stream-package"],
    ["cat", "cat-under-sea-room-animated-stream-package"],
    ["wolf", "wolf-under-sea-room-animated-stream-package"],
    ["turtle", "turtle-under-sea-room-animated-stream-package"],
    ["frog", "frog-under-sea-room-animated-stream-package"],
  ]),
  characters("lavender-spring", "Lavender Spring", [
    ["cat", "lavender-spring-cat-animated-stream-package"],
    ["fox", "lavender-spring-fox-animated-stream-package"],
    ["bunny", "lavender-spring-rabbit-animated-stream-package-bunny"],
    ["dog", "lavender-spring-dog-animated-stream-package"],
    ["redPanda", "lavender-spring-red-panda-animated-stream-package"],
  ]),
  characters("matcha", "Matcha", [
    ["cat", "matcha-cat-animated-stream-package-for-twitch-overlay-youtub"],
    ["panda", "matcha-panda-animated-stream-package-for-twitch-overlay-yout"],
    ["wolf", "matcha-wolf-animated-stream-package"],
    ["dragon", "matcha-dragon-animated-stream-package-for-twitch-overlay-you"],
    ["koala", "matcha-koala-animated-stream-package"],
  ]),
  characters("witch-cat", "Witch Cat", [
    ["cat", "witch-cat-animated-overlay-pack"],
    ["calico", "witch-cat-calico-animated-overlay-pack"],
  ]),

  // Halloween
  characters("halloween-purple", "Purple Gothic Halloween", [
    ["cat", "animated-halloween-twitch-overlay-pack-cat"],
    ["wolf", "animated-halloween-twitch-stream-overlay-pack-wolf"],
    ["raccoon", "animated-halloween-twitch-overlay-pack-raccoon"],
    ["bunny", "animated-halloween-twitch-stream-overlay-pack-bunny"],
    ["corgi", "animated-halloween-twitch-stream-overlay-pack-corgi"],
    ["axolotl", "animated-halloween-twitch-stream-overlay-pack-axolotl"],
  ]),
  characters("halloween-spooky", "Spooky Halloween", [
    ["cat", "animated-spooky-halloween-twitch-overlay-pack-cat"],
    ["wolf", "animated-spooky-halloween-twitch-overlay-pack-wolf"],
    ["raccoon", "animated-spooky-halloween-twitch-overlay-pack-raccoon"],
    ["bunny", "animated-spooky-halloween-twitch-overlay-pack"],
    ["axolotl", "animated-spooky-halloween-twitch-overlay-pack-axolotl"],
  ]),
  characters("halloween-minimalist", "Minimalist Halloween", [
    ["cat", "animated-halloween-twitch-overlay-pack"],
    ["wolf", "animated-halloween-twitch-overlay-pack-wolf"],
    ["raccoon", "minimalist-halloween-twitch-overlay-pack"],
    ["corgi", "minimalist-halloween-twitch-overlay-pack-animated"],
  ]),
  characters("halloween-room", "Spooky Halloween Room", [
    ["cat", "spooky-animated-halloween-cat-room-twitch-full-stream-pack"],
    ["wolf", "spooky-animated-halloween-wolf-room-twitch-full-stream-pack"],
    ["dragon", "spooky-animated-halloween-dragon-room-twitch-full-stream-pac"],
    ["calico", "spooky-animated-halloween-calico-cat-room-twitch-full-stream"],
    ["redPanda", "spooky-animated-halloween-red-panda-room-twitch-full-stream-"],
  ]),
  characters("halloween-overlay", "Halloween Overlay", [
    ["cat", "halloween-cat-overlay-animated-stream-pack"],
    ["axolotl", "halloween-axolotl-overlay-animated-stream-pack"],
  ]),

  // Emotes, badges and panels
  characters("cute-emotes", "10 Cute Emotes", [
    ["panda", "10-cute-panda-twitch-emotes"],
    ["wolf", "10-cute-wolf-twitch-emotes"],
    ["raccoon", "10-cute-raccoon-twitch-emotes"],
    ["otter", "10-cute-otter-twitch-emotes"],
    ["bat", "10-spooky-bat-twitch-emotes"],
  ]),
  characters("sakura-jars", "Sakura Jars Badges", [
    ["wolf", "sakura-wolf-jars-twitch-badges"],
    ["panda", "sakura-panda-jars-twitch-badges"],
    ["blackCat", "sakura-cat-jars-twitch-badges-black-cat"],
    ["tabby", "sakura-cat-jars-twitch-badges-orange-tabby"],
    ["bunny", "sakura-bunny-jars-twitch-badges"],
    ["bear", "sakura-bear-jars-twitch-badges"],
    ["polarBear", "sakura-polar-bear-jars-twitch-badges"],
    ["raccoon", "sakura-raccoon-jars-twitch-badges"],
    ["owl", "sakura-owl-jars-twitch-badges"],
    ["bat", "sakura-bat-jars-twitch-badges"],
    ["turtle", "sakura-turtle-jars-twitch-badges"],
    ["capybara", "sakura-capybara-jars-twitch-badges"],
  ]),
  characters("kawaii-panels", "30 Kawaii Panels", [
    ["cat", "30x-kawaii-cat-twitch-panels"],
    ["fox", "30x-kawaii-fox-twitch-panels"],
    ["tiger", "30x-kawaii-tiger-twitch-panels"],
    ["wolf", "30x-twitch-wolf-panels"],
    ["bunny", "30x-twitch-bunny-panels"],
    ["otter", "30x-kawaii-otter-twitch-panels"],
  ]),
  colors("gothic-panels", "30 Spooky Gothic Panels", [
    ["Pink", "#e85aa8", "30x-spooky-gothic-pink-twitch-panels"],
    ["Purple", "#8b4fd6", "30x-spooky-gothic-purple-twitch-panels"],
    ["Blue", "#4a86d8", "30x-spooky-gothic-bleu-twitch-panels"],
    ["Red", "#cf3a3a", "30x-spooky-gothic-red-twitch-panels"],
  ]),
  colors("star-bloom-tiktok", "Star Bloom TikTok", [
    ["Pink", "#f08bb0", "star-bloom-animated-tiktok-stream-overlay-package"],
    ["Purple", "#8a63d8", "purple-star-bloom-animated-tiktok-stream-overlay-package-tik"],
    ["Gold", "#d9b54a", "star-bloom-gold-animated-tiktok-stream-overlay-package-tikto"],
  ]),
];

/** Bundles that hold five packs in one download. */
export const BUNDLES = [
  "neon-drip-mega-bundle",
  "sakura-ink-mega-bundle",
  "neon-purple-lime-mega-bundle",
  "aura-throne-mega-bundle",
  "purple-christmas-animated-twitch-overlay-packs",
];

const FAMILY_BY_SLUG = new Map(FAMILIES.flatMap((f) => f.members.map((m) => [m.slug, f] as const)));

export function familyOf(slug: string): PackFamily | null {
  return FAMILY_BY_SLUG.get(slug) ?? null;
}

/** The family whose five packs this bundle holds. */
export function familyOfBundle(slug: string): PackFamily | null {
  return FAMILIES.find((f) => f.bundle === slug) ?? null;
}

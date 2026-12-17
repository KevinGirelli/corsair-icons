/**
 * The closed list of categories, and the words the importer uses to suggest one.
 * Adding a category also means adding it to `icons/manifest.schema.json`.
 */
export const CATEGORIES = [
  "arrows",
  "actions",
  "status",
  "navigation",
  "layout",
  "text",
  "files",
  "communication",
  "people",
  "media",
  "devices",
  "development",
  "security",
  "commerce",
  "charts",
  "time",
  "maps",
  "transport",
  "weather",
  "nature",
  "food",
  "home",
  "health",
  "symbols",
] as const;

export type Category = (typeof CATEGORIES)[number];

/** Suggestions by the first word of the name. The first category is the main one. */
const FIRST_WORD: [categories: Category[], words: string][] = [
  [["arrows"], "arrow arrows chevron chevrons corner move"],
  [["arrows", "actions"], "expand iteration redo refresh repeat rotate shrink shuffle undo"],
  [["arrows", "charts"], "trending"],
  [
    ["actions"],
    "ban bookmark cog combine copy delete download edit eject eraser external eye filter focus form funnel group import lasso log maximize minimize merge minus pen pencil pin pipette plus pointer recycle remove replace save scan search send settings share sliders sparkles split stamp toggle touchpad trash ungroup unlink upload view vote wand zoom",
  ],
  [["devices", "actions"], "mouse"],
  [["actions", "media"], "crop paintbrush palette scissors slice swatch brush"],
  [["actions", "layout"], "bring fold unfold scaling scale stretch"],
  [["actions", "files"], "clipboard paperclip"],
  [["actions", "navigation"], "command link"],
  [["status", "actions"], "check x power"],
  [["actions", "development"], "inspection"],
  [["status"], "badge info loader closed spotlight summary"],
  [["status", "communication"], "bell"],
  [["status", "security"], "siren"],
  [["status", "devices"], "battery signal"],
  [["status", "transport"], "construction traffic"],
  [["status", "health"], "activity biohazard radiation skull"],
  [["navigation"], "ellipsis menu panel panels sidebar dock"],
  [["navigation", "home"], "house houses"],
  [["navigation", "maps"], "signpost milestone waypoints navigation"],
  [["navigation", "layout"], "app"],
  [
    ["layout"],
    "align between columns frame fullscreen gallery gap grid grip kanban layer layers layout picture proportions ratio rows section separator space squares",
  ],
  [["layout", "charts"], "table sheet"],
  [["layout", "media"], "blend wallpaper"],
  [
    ["text"],
    "a ampersand ampersands asterisk baseline bold case heading highlighter italic languages letters ligature list pilcrow quote signature spell strikethrough subscript superscript text type underline whole feather",
  ],
  [["files"], "archive file files folder folders logs newspaper"],
  [["files", "text"], "notebook notepad sticky scroll sticker"],
  [["files"], "book library"],
  [["files", "commerce"], "briefcase"],
  [
    ["communication"],
    "at contact forward inbox mail mailbox mails megaphone message messages phone reply rss send speech voicemail podcast",
  ],
  [["communication", "devices"], "antenna satellite"],
  [
    ["people"],
    "accessibility baby crown face footprints hand handshake mars non person podium thumbs transgender user users venus venetian mouth",
  ],
  [["people", "health"], "ear"],
  [["people", "files"], "graduation id lectern"],
  [["people", "food"], "chef"],
  [["people", "home"], "backpack glasses hat shirt sport"],
  [["people", "symbols"], "party"],
  [
    ["media"],
    "ad airplay album aperture audio boom camera captions cassette clapperboard clef disc drama drum fast film guitar headphones headphone headset image images metronome mic midi music pause piano play rewind skip speaker step switch theater turntable tv video videotape volume",
  ],
  [["media", "devices"], "cast radio"],
  [["media", "food"], "popcorn"],
  [
    ["devices"],
    "bluetooth calculator card computer ethernet gamepad hard hd hdmi joystick keyboard laptop memory monitor nfc pc printer projector router screen smartphone tablet usb vibrate webcam wifi unplug",
  ],
  [["devices", "development"], "circuit cpu gpu microchip"],
  [["devices", "transport"], "drone"],
  [["devices", "home"], "robot plug cable"],
  [["devices", "time"], "watch"],
  [
    ["development"],
    "binary blocks bot braces brackets bug code component container database diff git network parentheses puzzle regex server terminal variable webhook workflow",
  ],
  [["development", "commerce"], "qr"],
  [["security"], "bomb cctv fingerprint gavel key lock shield vault"],
  [["security", "home"], "fence fire"],
  [
    ["commerce"],
    "armenian bangladeshi banknote barcode bitcoin coins credit currency dollar euro georgian gift handbag indian japanese kazakh nepali package paper philippine piggy pound receipt russian saudi shopping store swiss tag tags ticket tickets turkish wallet",
  ],
  [["commerce", "security"], "gem"],
  [["commerce", "files"], "box boxes"],
  [["charts"], "chart decimals gauge presentation radar"],
  [["time"], "calendar calendars clock hourglass timer"],
  [["time", "charts"], "timeline"],
  [["time", "status"], "alarm"],
  [["maps"], "compass earth flag globe land locate map route telescope binoculars luggage"],
  [["maps", "commerce"], "landmark"],
  [["maps", "nature"], "mountain tent park"],
  [
    ["transport"],
    "ambulance anchor baggage bike bus car caravan cone engine ev ferris forklift fuel helicopter kayak life motorbike parking plane road rocket roller sailboat scooter ship tractor trailer train tram truck van",
  ],
  [["transport", "maps"], "bridge lighthouse"],
  [["transport", "commerce"], "barrel"],
  [
    ["weather"],
    "cloud cloudy droplet droplets eclipse haze moon rainbow snowflake sun sunrise sunset thermometer tornado umbrella wind",
  ],
  [["weather", "nature"], "waves galaxy"],
  [["weather", "home"], "solar parasol"],
  [["weather", "symbols"], "zap"],
  [
    ["nature"],
    "bird bubbles cannabis cat clover dog flame flower leaf leafy panda paw plant rabbit rat rose shell shrub snail sprout squirrel stone tree trees turtle",
  ],
  [["nature", "food"], "fish shrimp hop wheat"],
  [["nature", "development"], "worm"],
  [["nature", "home"], "birdhouse fishing"],
  [
    ["food"],
    "apple banana bean beef beer bottle broccoli cake can candy carrot carton cherry citrus coffee cookie cooking croissant cup cupcake dessert donut drumstick egg glass grape ham hamburger ice lollipop martini milk nut pizza popsicle salad sandwich soup utensils wine",
  ],
  [["food", "nature"], "vegan"],
  [["food", "home"], "microwave refrigerator amphora"],
  [
    ["home"],
    "air anvil armchair axe bath bed blender blinds bolt brick broom bucket candle cigarette door drafting drill fan faucet flashlight hammer heater lamp lightbulb magnet mop paint pickaxe pocket rocking ruler shelving shovel shower shredder soap sofa spool spray toilet tool toolbox toothbrush towel toy trash tube utility washing wrench mirror",
  ],
  [["home", "devices"], "dam"],
  [["home", "communication"], "concierge"],
  [
    ["home", "maps"],
    "building castle church factory hotel mosque school tower university warehouse",
  ],
  [["home", "health"], "hospital"],
  [
    ["health"],
    "bandage beaker biceps bone bow brain dna dumbbell flask germ goal heart iv medal microscope pill rugby stethoscope syringe tablets target test trophy virus volleyball weight whistle",
  ],
  [["health", "symbols"], "cross swords sword award"],
  [
    ["symbols"],
    "astroid atom axis angle chess circle club contrast copyleft copyright creative crosshair cuboid cylinder diameter diamond dice dices divide dome dot balloon ellipse equal ghost hash helix hexagon infinity lambda lens line octagon omega orbit origami pentagon percent phi pi playing pyramid radical radius rectangle ribbon shapes sigma slash option spade sparkle spline square squircle star tally tangent tic torus triangle triangles vector zodiac",
  ],
];

/** Shapes that hold another drawing (`circle-check`): what is inside decides. */
const CONTAINERS = new Set([
  "badge",
  "circle",
  "diamond",
  "hexagon",
  "octagon",
  "rectangle",
  "square",
  "squircle",
  "triangle",
]);

/** Words after the first that add a category: `calendar-search`, `user-lock`. */
const LATER_WORD: [category: Category, words: string][] = [
  ["status", "alert warning check x power info question"],
  [
    "arrows",
    "arrow arrows chevron chevrons up down left right cw ccw sync incoming outgoing forward forwarded",
  ],
  ["files", "file folder archive clipboard"],
  ["communication", "mail message phone bell"],
  ["people", "user users smiling"],
  ["media", "play pause music mic audio image camera video headphone vocal volume"],
  ["development", "code git terminal bug database braces brackets"],
  ["security", "lock key keyhole shield locked"],
  [
    "commerce",
    "cart bag basket card dollar euro cent percent sterling franc ruble rupee yen lira coins package",
  ],
  ["charts", "chart activity gauge kanban"],
  ["time", "clock calendar timer"],
  ["maps", "pin map"],
  ["weather", "sun moon snow snowflake drizzle rain lightning hail fog wind"],
  ["health", "heart pulse medical"],
  ["devices", "wifi smartphone usb nfc"],
  ["actions", "pen pencil search plus minus copy scissors trash"],
];

function index(groups: [Category | Category[], string][]): Map<string, Category[]> {
  const words = new Map<string, Category[]>();
  for (const [categories, list] of groups) {
    for (const word of list.split(" ")) {
      if (!words.has(word)) words.set(word, [categories].flat());
    }
  }
  return words;
}

const first = index(FIRST_WORD);
const later = index(LATER_WORD);

/**
 * Suggests one to three categories for a new icon. Returns none when the name
 * says nothing: `check-icons` then fails until someone picks them by hand.
 */
export function suggestCategories(name: string): Category[] {
  const [head = "", ...rest] = name.split("-");
  const inside = rest.flatMap((word) => later.get(word) ?? []);
  const own = first.get(head) ?? [];

  if (CONTAINERS.has(head) && rest.length > 0) {
    const content = inside.length > 0 ? inside : (first.get(rest[0] ?? "") ?? []);
    return content.length > 0 ? [...new Set(content)].slice(0, 2) : own;
  }
  // `up`, `down`, `left` and `right` only describe where things are in most names.
  const extra = inside.filter((category) => category !== "arrows");
  return [...new Set([...own, ...extra])].slice(0, 3);
}

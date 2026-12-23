/* data.js: sample projects, services, packages and materials.
   Photos are Pexels numbers. "ratio" is height divided by width for the card. "budget" is a position in CONFIG.budgetBands, starting at 0. */
'use strict';
const ROOMS = ["Living", "Kitchen", "Bedroom", "Office", "Retail"];
const MATERIALS = {
  limewash: "Limewash plaster", boucle: "Wool bouclé", linen: "Washed linen", oak: "Oiled oak", walnut: "Walnut veneer", rattan: "Woven rattan", quartz: "Dark quartz", travertine: "Travertine tile",
  laminate: "Matt greige laminate", cotton: "Slub cotton", brass: "Aged brass", concrete: "Sealed concrete", jute: "Jute rug", steel: "Black steel", glass: "Reeded glass", pine: "Waxed pine", terracotta: "Terracotta", paint: "Chalk white paint"
};
const PROJECTS = [
  { id: "plaster-and-shade", title: "Plaster and Shade", room: "Living", location: "Gulshan 2, Dhaka", area: 2400, year: 2025, cover: "29383010", ratio: 1.22, before: "7031616", featured: true,
    alt: "Living room with grey-brown plaster walls, two round chairs and long curtains", line: "Hand-finished plaster that changes with the afternoon light.",
    brief: "The owners had a bright, hard room with bare white walls and a west-facing window. By four in the afternoon nobody wanted to sit in it. They asked for somewhere to talk after dinner, with no television.",
    approach: ["We finished the walls in limewash plaster, which takes the glare out of the sun without making the room dark.", "Two layers of curtain let the family choose between soft light and full shade.", "The chairs are round and light, so they can turn to face the sofa or the window."],
    materials: ["limewash", "boucle", "linen", "oak"], scope: "Full design of a living room and entrance", duration: "14 weeks", budget: 2,
    gallery: [["40243908", "A side table and a carafe beside the sofa"], ["34797746", "Bouclé chairs and white vases by the timber console"], ["5989135", "A plastered niche for dried grasses"]] },
  { id: "oak-kitchen", title: "Oak Kitchen", room: "Kitchen", location: "Bashundhara R/A, Dhaka", area: 210, year: 2025, cover: "30580858", ratio: .78, before: "24245780", featured: true,
    alt: "Kitchen with pale timber cabinets, a dark worktop and a small island", line: "Plain oak fronts, one dark worktop and a place for the rice bin.",
    brief: "A family of six cooks here twice a day. The old kitchen had carved doors that held grease and corner cabinets nobody could reach.",
    approach: ["The new doors have a simple frame and a flat middle, so they wipe clean quickly.", "Tall cupboards hold the fridge, oven and dry store on one wall, so the cook does not cross the room.", "The island is narrow on purpose. Two people can pass behind it."],
    materials: ["oak", "quartz", "steel"], scope: "Kitchen design, drawings and site supervision", duration: "9 weeks", budget: 1,
    gallery: [["15124969", "Fitting week: cabinets in, lights being tested"], ["5252534", "A tall bank of cupboards in oak and white"]] },
  { id: "reading-sofa", title: "The Reading Sofa", room: "Living", location: "Dhanmondi, Dhaka", area: 1650, year: 2024, cover: "7750027", ratio: .8, before: "8146158", featured: false,
    alt: "Low linen sofa in front of a tall window with plants on the sill", line: "A deep sofa under the window, and shelves for a retired teacher's books.",
    brief: "The apartment had good windows and nothing near them. The owner reads every morning and wanted to do it in daylight.",
    approach: ["The sofa sits under the window, deep enough to put your feet up.", "We kept the wall panels and painted them one shade of white.", "In the dining corner, slatted timber hides the door to the service area."],
    materials: ["linen", "paint", "rattan", "jute"], scope: "Full apartment design", duration: "16 weeks", budget: 2,
    gallery: [["29559667", "Dining corner with a woven lamp and slatted timber"], ["8763072", "A plain oak table for weekday meals"]] },
  { id: "tejgaon-loft", title: "Tejgaon Loft Office", room: "Office", location: "Tejgaon, Dhaka", area: 5200, year: 2025, cover: "380768", ratio: .74, before: "18672134", featured: true,
    alt: "Open office with white columns, long desks and tall potted palms", line: "A bare concrete floor turned into desks for forty people.",
    brief: "A software team rented a shell with columns down the middle. They needed forty desks, two quiet rooms and a floor that could go back to the landlord unharmed.",
    approach: ["Desks run between the columns, so nobody sits facing one.", "Tall plants in movable pots divide the floor instead of partitions.", "All cabling runs in surface trays that can be removed at the end of the lease."],
    materials: ["concrete", "steel", "pine", "paint"], scope: "Office layout, lighting and fit-out drawings", duration: "12 weeks", budget: 3,
    gallery: [["8373803", "A quiet corner for calls"], ["33827333", "Finance team desks along the window side"]] },
  { id: "linen-room", title: "Linen Room", room: "Bedroom", location: "Baridhara DOHS, Dhaka", area: 320, year: 2024, cover: "14101565", ratio: 1.25, before: "11018240", featured: false,
    alt: "Bed with a textured beige cover in a pale bedroom with thin curtains", line: "One colour, five textures and no overhead light.",
    brief: "The couple work long hospital shifts and often sleep in the day. They wanted a room that stays calm at noon.",
    approach: ["A blackout layer sits behind the thin curtain and closes from the bed.", "Everything is close to one colour, so the texture does the work.", "Wall lights replaced the ceiling light."],
    materials: ["linen", "cotton", "oak"], scope: "Single room design and sourcing", duration: "6 weeks", budget: 1,
    gallery: [["35747339", "Wall light and bedside shelf"], ["5825584", "Washed linen on the guest bed"]] },
  { id: "corner-boutique", title: "Corner Boutique", room: "Retail", location: "Banani 11, Dhaka", area: 780, year: 2024, cover: "7618822", ratio: 1.18, before: "9908376", featured: false,
    alt: "Small clothes shop with timber shelves, bags and garments on a rail", line: "Three pine frames that move when the collection changes.",
    brief: "The owner changes the display every six weeks and was paying a carpenter each time. The shop is only 24 feet deep.",
    approach: ["Shelves and rails hang from three timber frames that two people can move.", "The till moved to the side wall, which opened the view from the street.", "Warm light on the clothes and dimmer light on the ceiling make the shop look deeper."],
    materials: ["pine", "steel", "paint"], scope: "Retail concept, joinery drawings and lighting", duration: "7 weeks", budget: 1,
    gallery: [["5418897", "The window side with a central table"], ["6044227", "Plain wall kept free for one outfit"]] },
  { id: "travertine-kitchen", title: "Travertine Kitchen", room: "Kitchen", location: "Banani, Dhaka", area: 180, year: 2025, cover: "7533765", ratio: 1, before: "13652781", featured: false,
    alt: "Handleless greige kitchen with stone tiles and a brown stone worktop", line: "Handleless cabinets and stone tile in a narrow city kitchen.",
    brief: "The old kitchen was dark, tiled in four patterns and had one socket. The owners cook together and kept bumping into open doors.",
    approach: ["Handleless drawers replaced most of the hinged doors.", "One stone tile runs from the worktop to the ceiling.", "Lights under the wall units shine on the worktop, not into your eyes."],
    materials: ["travertine", "laminate", "quartz"], scope: "Kitchen design and material selection", duration: "8 weeks", budget: 1,
    gallery: [["6523269", "Sink run under the window"]] },
  { id: "lakeside-boardroom", title: "Timber Boardroom", room: "Office", location: "Karwan Bazar, Dhaka", area: 1100, year: 2023, cover: "5387614", ratio: .76, before: "2505120", featured: false,
    alt: "Meeting room with a long timber table, mesh chairs and a glass wall", line: "A long table, soft ceiling and a room that does not echo.",
    brief: "Clients complained that they could not hear each other on calls. The room was glass on two sides with a hard ceiling.",
    approach: ["Timber slats with felt behind them absorb the echo.", "The table is one long run with power every second seat.", "Low lamps mark the table and leave the edges of the room dim."],
    materials: ["oak", "steel", "glass"], scope: "Meeting room design and supervision", duration: "8 weeks", budget: 2,
    gallery: [["36755512", "Upholstered chairs in a warm grey"]] },
  { id: "walnut-headboard", title: "Walnut Headboard", room: "Bedroom", location: "Uttara, Dhaka", area: 260, year: 2023, cover: "27469712", ratio: .82, before: "35419410", featured: false,
    alt: "White bedding against a walnut headboard with a small round lamp", line: "A headboard made from a grandfather's wardrobe.",
    brief: "The family had a walnut wardrobe that no longer fitted the room and did not want to sell it.",
    approach: ["A carpenter cut the wardrobe doors into the headboard and two side tables.", "White bedding and off-white walls let the timber be the only dark thing in the room.", "Storage moved under the bed."],
    materials: ["walnut", "cotton", "brass"], scope: "Single room design and joinery", duration: "5 weeks", budget: 0,
    gallery: [["545012", "The second side table, with a copper lamp"], ["16641321", "Bedside lamp in the guest room"]] },
  { id: "clay-and-fern", title: "Clay and Fern", room: "Retail", location: "Khulshi, Chattogram", area: 620, year: 2023, cover: "14723067", ratio: 1.24, before: "7937303", featured: false,
    alt: "Pottery shop with white shelves, hanging plants and a timber ladder", line: "A pottery shop where the shelves are the only decoration.",
    brief: "A potter was moving from an online page to her first shop. The budget had to leave money for stock.",
    approach: ["White shelves run floor to ceiling on both long walls and cost less than cabinets.", "A sliding ladder reaches the top shelf, which doubles as the store room.", "Plants soften the grid and hide the pipes."],
    materials: ["pine", "terracotta", "paint"], scope: "Retail concept and shelving drawings", duration: "5 weeks", budget: 0,
    gallery: [["30339553", "Pine shelves near the till"], ["14770817", "White glaze on white shelves"]] }
];
/* "usesPackage" services are priced by area with one of the packages. The rest start from "priceFrom". */
const SERVICES = [
  { id: "full", name: "Full design", icon: "house", promise: "Every room in the home, from layout to the last switch plate.", usesPackage: true, includes: ["Measured survey", "Layout and furniture plan", "Lighting and electrical drawings", "Material schedule"] },
  { id: "room", name: "Single room", icon: "sofa", promise: "One room redesigned, with a shopping list you can use yourself.", priceFrom: 45000, includes: ["Layout for one room", "Colour and material board", "Shopping list with prices"] },
  { id: "kitchen", name: "Kitchen", icon: "cooking-pot", promise: "Storage, worktops and air flow planned around how you cook.", priceFrom: 60000, includes: ["Cooking and storage interview", "Cabinet drawings for your carpenter", "Appliance and ventilation plan"] },
  { id: "office", name: "Office or shop", icon: "briefcase-business", promise: "Workplaces and shops that fit your lease and your opening date.", usesPackage: true, includes: ["Seating or display plan", "Lighting plan", "Phased schedule so you can keep working"] },
  { id: "viz", name: "3D visualisation", icon: "box", promise: "See the room before you pay for it, using your own drawings.", priceFrom: 12000, includes: ["Two still views of one room", "One round of changes", "Files for your contractor"] }
];
const PACKAGES = [
  { id: "essential", name: "Essential", note: "For people who will manage the work themselves" },
  { id: "signature", name: "Signature", note: "Design plus regular site visits", popular: true },
  { id: "bespoke", name: "Bespoke", note: "Custom furniture and full supervision" }
];
/* One row for each feature. Values follow the order of PACKAGES. true is a tick, false is a dash. */
const PACKAGE_ROWS = [
  ["Layout and furniture plan", true, true, true],
  ["Mood board and colours", true, true, true],
  ["3D views", "1 per main room", "3 per room", "Unlimited rooms and angles"],
  ["Rounds of changes", "1", "3", "Until drawings are signed"],
  ["Material selection", "List to buy from", "Market visit with you", "We source and check samples"],
  ["Electrical and lighting drawings", false, true, true],
  ["Site visits", false, "Every week", "Three a week"],
  ["Custom furniture drawings", false, false, true],
  ["Support after handover", "30 days", "6 months", "12 months"]
];

/* config.js: the only file you need to edit for business settings. All prices are samples. */
'use strict';
const CONFIG = {
  brandName: "Shimul & Shal",
  tagline: "Interiors that feel lived in",
  refPrefix: "ID",
  whatsappNumber: "8801817807594",        // international format, no + or spaces
  whatsappHello: "Assalamu alaikum, I would like to discuss an interior project",
  currency: "৳",
  contact: { phone: "01817807594", email: "studio@shimulshal.example", address: "House 14, Road 7, Dhanmondi, Dhaka 1205", hours: "Saturday to Thursday, 10:00–19:00" },
  /* Design fee for one square foot. "minArea" is the smallest area we bill. Building work and furniture are extra. */
  packagePrices: {
    essential: { perSqft: 90, minArea: 600 },
    signature: { perSqft: 180, minArea: 900 },
    bespoke: { perSqft: 320, minArea: 1500 }
  },
  estimate: { defaultArea: 1450, minArea: 50, maxArea: 50000 },
  consult: {
    fee: 2000,
    duration: "90 minutes",
    modes: ["Studio visit", "On site", "Video call"],   // "On site" also asks for the address
    /* Start times for each weekday in Dhaka time. 0 is Sunday, 5 is Friday. A missing day is closed. */
    slots: { 0: ["11:00", "15:00", "17:30"], 1: ["11:00", "15:00", "17:30"], 2: ["11:00", "15:00", "17:30"], 3: ["11:00", "15:00", "17:30"], 4: ["11:00", "15:00"], 6: ["11:00", "13:30", "16:00"] },
    closedDates: [],                                    // holidays, for example ["2027-03-26"]
    noticeHours: 24,
    maxDaysAhead: 45,
    allowPayLater: true                                 // false: a transaction ID is always required
  },
  payments: { bKash: "01817807594", Nagad: "01817807594", Bank: "Sample Bank, A/C 0000 000 000, Dhanmondi branch" },
  budgetBands: ["Under ৳5 lakh", "৳5–15 lakh", "৳15–40 lakh", "৳40 lakh+"],
  timelines: ["As soon as possible", "1–2 months", "3–4 months", "Just planning"],
  floorPlan: { maxMb: 10 },
  storageKeys: { draft: "id.draft.v1", profile: "id.profile.v1", history: "id.history.v1", tip: "id.tip.v1", theme: "id.theme.v1" }
};

// All invitation content lives here: edit this file to customise the site.

export const wedding = {
  partner1: "Husny",
  partner2: "Sabeena",
  monogram: ["H", "S"] as const,

  // Public address of the site, used for guest links and link previews.
  // Leave empty to use whatever domain the admin page is opened on.
  baseUrl: "https://sabeena-husny-invitation.vercel.app",

  eventName: "Wedding",
  // Shown at the top of the invitation card. Leave empty to hide it.
  blessing: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
  dateShort: "24 . 04 . 27",
  dateLong: "24 April 2027",
  weekday: "Saturday",
  dateParts: ["24", "April", "2027"] as const, // big date in the hero
  timeLabel: "6:00 PM", // shown on the venue card as "from 6:00 PM"; empty hides it
  timeRange: "6:00 PM – 11:00 PM",
  // Countdown target and calendar entry
  start: "2027-04-24T18:00:00+05:30",
  end: "2027-04-24T23:00:00+05:30",

  // Bride and groom with their parents, shown on the invitation card in this order
  families: [
    { name: "Husny Ahmedh", role: "The Groom", relation: "Son of", parents: ["Mr. & Mrs. Habeeb Mohamed"] },
    { name: "Sabeena Jurangpathy", role: "The Bride", relation: "Daughter of", parents: ["Mr. & Mrs. Nazeer Jurangpathy"] },
  ],

  venue: {
    name: "The Pharo Hotel",
    area: "Nittambuwa",
    address: "137 Kandy - Colombo Rd, Nittambuwa 11880, Sri Lanka",
    mapQuery: "137 Kandy - Colombo Rd, Nittambuwa 11880, Sri Lanka",
    mapsUrl: "https://maps.app.goo.gl/gJcL6dqbdfqFoK1n6",
  },

  // Programme, shown as a timeline. Leave time empty until it is confirmed.
  events: [
    { title: "Function Begins", time: "6:00 PM", icon: "sparkle", note: "The celebration begins" },
    { title: "Groom's Entrance", time: "6:30 PM", icon: "heart", note: "Followed by the bride's entrance 10–15 minutes later" },
    { title: "Cake Cutting", time: "7:00 PM", icon: "rings", note: "A sweet moment together" },
    { title: "Dinner", time: "8:00 PM", icon: "utensils", note: "A feast beneath the stars" },
    { title: "Function Ends", time: "11:00 PM", icon: "home", note: "Until we meet again" },
  ],

  // Shown at the foot of the page. Add the couple's numbers here, e.g.
  // { label: "Husny · 07X XXX XXXX", href: "tel:+947XXXXXXXX", whatsapp: false }
  contacts: [] as { label: string; href: string; whatsapp: boolean }[],

  // Dress code card. Leave colors empty to hide the card.
  dressCode: {
    title: "Galaxy Sky",
    note: "Come dressed in the colours of the night sky: purple, violet and black.",
    colors: [
      { name: "Purple", hex: "#5B2A86" },
      { name: "Violet", hex: "#8F5BD6" },
      { name: "Black", hex: "#0B0A14" },
    ] as { name: string; hex: string }[],
    // What the couple will wear, shown under the guest colours. Leave empty to hide.
    couple: [
      { role: "The Bride", outfit: "Champagne gold with a touch of purple", colors: ["#F3E3BA", "#D9BC7E 58%", "#9A6AD8"] },
      { role: "The Groom", outfit: "Black with purple", colors: ["#0B0A14", "#16112A 45%", "#8F5BD6"] },
    ],
  },

  maxGuests: 6,

  // Shown on the RSVP card as "Kindly respond by ...". Leave empty for "at your earliest convenience".
  rsvpBy: "",

  // Google Apps Script web app that saves RSVPs to this couple's sheet (google-apps-script/Code.gs).
  // The RSVP_SCRIPT_URL environment variable overrides this.
  rsvpScriptUrl: "https://script.google.com/macros/s/AKfycbxBnvOrRTgCZzmuWf51s6z7hOMyDqNuiLtuyENnU3vKQ9-JS8lnb2twysX78SUpLj4mMg/exec",
};

export const coupleNames = `${wedding.partner1} & ${wedding.partner2}`;

// Link-preview image for WhatsApp, Facebook, etc.
export const ogImage = { url: "/assets/og-husny-sabeena-names.jpg", width: 1200, height: 1200, alt: `${coupleNames} · ${wedding.eventName}` };

export const mapsLink = wedding.venue.mapsUrl ||
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(wedding.venue.mapQuery);

export const mapsEmbed =
  "https://maps.google.com/maps?q=" + encodeURIComponent(wedding.venue.mapQuery) + "&z=15&output=embed";

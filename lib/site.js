export const SITE = {
  name: "ProtoPulse Technologies",
  short: "ProtoPulse",
  tagline: "The Home of Innovations",
  slogan: "Where impossibles are made possible",
  description:
    "ProtoPulse Technologies is a Kenyan electronics and technology company in Nairobi that sells Arduino, ESP32 and electronic components, builds custom prototypes and IoT systems, runs an online electronics academy, and develops software including PayMe and TatuDesk.",
  founder: "Hamisi Mjk",
  // Add ONLY real profile URLs, e.g. LinkedIn company page, GitHub organisation, Facebook page, X, YouTube, Crunchbase, Google Business Profile link
  social: ["https://www.facebook.com/share/r/1E9LDQEL9P/"],
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://protopulsetechnologies.co.ke",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "254746478955",
  email: "protopulsetechnologies@gmail.com",
  phone: "+254746478955",
  phoneDisplay: "0746 478 955",
  payme: "https://payme.protopulsetechnologies.co.ke",
  tatudesk: "https://tatudesk.protopulsetechnologies.co.ke",
  location: "Nairobi, Kenya",
};

export function whatsappLink(message) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/academy", label: "Academy" },
  { href: "/guides", label: "Guides" },
  { href: "/payme", label: "PayMe" },
  { href: "/tatudesk", label: "TatuDesk" },
];

// Category pages are SEO landing pages: title/blurb use the words students search.
export const CATEGORIES = [
  {
    slug: "microcontrollers",
    name: "Microcontrollers",
    title: "Arduino & ESP32 Price in Kenya",
    blurb:
      "Buy Arduino Uno, Arduino Nano, Arduino Mega, ESP32 DevKit and ESP8266 NodeMCU boards in Kenya. Every board is tested before it leaves the bench, and we can help you pick the right one for your project.",
  },
  {
    slug: "mosfets-and-transistors",
    name: "MOSFETs & Transistors",
    title: "MOSFETs & Transistors in Kenya (IRFZ44N, IRLZ44N, BC547)",
    blurb:
      "Power MOSFETs and small-signal transistors for motor drivers, relays, LED switching and amplifier projects. Logic-level and standard MOSFETs are labelled so you do not buy the wrong one.",
  },
  {
    slug: "sensors",
    name: "Sensors",
    title: "Arduino & ESP32 Sensors in Kenya",
    blurb:
      "Temperature, humidity, distance, motion, gas and RFID sensors that work with Arduino and ESP32. Ideal for IoT and final year project builds.",
  },
  {
    slug: "resistors-and-capacitors",
    name: "Resistors & Capacitors",
    title: "Resistors, Capacitors & Passive Components in Kenya",
    blurb:
      "Resistor assortments, capacitors and other passive components for prototyping and repair. Buy a kit or ask for a specific value.",
  },
  {
    slug: "motors-and-drivers",
    name: "Motors & Drivers",
    title: "Motors, Servos & Motor Drivers in Kenya",
    blurb:
      "Servo motors, DC motors, stepper drivers and relay modules for robotics, automation and pump-control projects.",
  },
  {
    slug: "displays",
    name: "Displays",
    title: "LCD & OLED Displays for Arduino in Kenya",
    blurb: "16x2 LCDs with I2C backpacks and OLED screens for Arduino and ESP32 projects.",
  },
  {
    slug: "power-and-charging",
    name: "Power & Charging",
    title: "Battery Chargers, Regulators & Power Modules in Kenya",
    blurb:
      "Lithium charging modules, voltage regulators and buck converters for battery-powered projects and repair work.",
  },
  {
    slug: "tools-and-soldering",
    name: "Tools & Soldering",
    title: "Soldering Tools & Electronics Workshop Supplies in Kenya",
    blurb:
      "Soldering irons, solder, flux and wick, plus multimeters and the basic tools you need for electronics and phone repair.",
  },
  {
    slug: "kits-and-accessories",
    name: "Kits & Accessories",
    title: "Electronics Starter Kits, Breadboards & Jumper Wires in Kenya",
    blurb: "Breadboards, jumper wires and starter kits so you can start building straight away.",
  },
];

export function categoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}
export function categoryByName(name) {
  return CATEGORIES.find((c) => c.name === name);
}

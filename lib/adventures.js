// Curated adventure list (JS only)
export const ADVENTURES = [
  { name: "Rishikesh", description: "White-water rafting and river adventures", imageQuery: "Rishikesh rafting Ganges river" },
  { name: "Manali", description: "Paragliding and skiing in Himachal", imageQuery: "Manali paragliding Solang Valley" },
  { name: "Leh-Ladakh", description: "Biking and high-altitude trekking", imageQuery: "Ladakh motorcycle Khardung La" },
  { name: "Goa", description: "Water sports like jet-skiing and parasailing", imageQuery: "Goa parasailing beach" },
  { name: "Auli", description: "Skiing and snowboarding in Uttarakhand", imageQuery: "Auli skiing snow slopes" },
  { name: "Coorg", description: "Trekking and river rafting in Karnataka", imageQuery: "Coorg rafting western ghats" },
  { name: "Andaman Islands", description: "Scuba diving and snorkeling", imageQuery: "Andaman scuba diving coral" },
  { name: "Spiti Valley", description: "Trekking and mountain adventures", imageQuery: "Spiti valley mountains trek" },
  { name: "Jim Corbett National Park", description: "Safari and wildlife adventure", imageQuery: "Jim Corbett safari jeep" },
  { name: "Sikkim", description: "River rafting and mountain trekking", imageQuery: "Sikkim rafting Teesta river" },
  { name: "Zanskar Valley", description: "Trekking and river crossing adventures", imageQuery: "Zanskar river trek" },
  { name: "Himachal Pradesh", description: "Paragliding in Bir Billing", imageQuery: "Bir Billing paragliding" },
  { name: "Munnar", description: "Trekking and plantation walks", imageQuery: "Munnar tea plantation trek" },
  { name: "Ranikhet", description: "Trekking and mountain adventure", imageQuery: "Ranikhet trekking hills" },
  { name: "Kumarakom", description: "Backwater kayaking and canoeing", imageQuery: "Kumarakom kayaking backwaters" },
  { name: "Havelock Island", description: "Scuba diving and sea adventures", imageQuery: "Havelock island scuba" },
  { name: "Rajasthan", description: "Desert camping and camel safari", imageQuery: "Rajasthan desert camel safari" },
  { name: "Kaziranga National Park", description: "Elephant safari and wildlife adventure", imageQuery: "Kaziranga elephant safari" },
  { name: "Meghalaya", description: "Caving and waterfall trekking", imageQuery: "Meghalaya caves waterfalls trek" },
  { name: "Wayanad", description: "Trekking and wildlife sanctuary visit", imageQuery: "Wayanad trekking forest" },
  { name: "Rishikesh Adventure", description: "Camping and cliff jumping", imageQuery: "Rishikesh camping cliff jump" },
  { name: "Araku Valley", description: "Trekking and waterfall exploration", imageQuery: "Araku valley waterfalls trek" },
  { name: "Chamba", description: "Trekking and river adventures", imageQuery: "Chamba river trek" },
  { name: "Gulmarg", description: "Skiing and snow adventures", imageQuery: "Gulmarg skiing gondola" },
  { name: "Valley of Flowers", description: "Trekking and rare flora", imageQuery: "Valley of Flowers trek" },
  { name: "Pelling", description: "Trekking and Himalayan adventure", imageQuery: "Pelling Himalayas trek" },
  { name: "Coorg Adventure", description: "Camping and river adventure", imageQuery: "Coorg camping river" },
  { name: "Dzukou Valley", description: "Trekking and scenic valley views", imageQuery: "Dzukou valley trek" },
  { name: "Spiti Valley Adventure", description: "High-altitude camping and trekking", imageQuery: "Spiti camping high altitude" },
  { name: "Andaman Adventure", description: "Kayaking and scuba diving", imageQuery: "Andaman kayaking scuba" },
  { name: "Tawang", description: "Trekking and monasteries", imageQuery: "Tawang monastery trek" },
  { name: "Hampi", description: "River coracle rides and adventure sports", imageQuery: "Hampi coracle tungabhadra" },
  { name: "Vagamon", description: "Trekking and paragliding", imageQuery: "Vagamon paragliding meadows" },
]

export function getAdventures() {
  return ADVENTURES
}

export function adventureImageQuery(a) {
  return a.imageQuery || `${a.name} ${a.description}`
}

// If a CSV-provided direct random URL was given, expose it for the image component
export function adventureRandomUrl(a) {
  return a.apiRandomUrl || null
}

export function adventureWikiUrl(a) {
  const q = encodeURIComponent(a.name)
  return `https://en.wikipedia.org/w/index.php?search=${q}`
}



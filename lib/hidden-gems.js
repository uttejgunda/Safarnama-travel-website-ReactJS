// Hidden Gems dataset
// Minimal fields with optional tags to support basic filtering
import { slugify } from "@/lib/utils"

export const HIDDEN_GEMS = [
  { name: "Nongjrong", state: "Meghalaya", description: "A tranquil village known for its misty hills and waterfalls", whyFamous: "Misty hills and waterfalls", tags: ["nature", "hills", "monsoon"], imageQuery: "Nongjrong Meghalaya" },
  { name: "Tirthan Valley", state: "Himachal Pradesh", description: "Serene valley offering trout fishing and Great Himalayan National Park treks", whyFamous: "Trout fishing and GHNP treks", tags: ["nature", "hills", "trek"], imageQuery: "Tirthan Valley" },
  { name: "Ziro Valley", state: "Arunachal Pradesh", description: "Home to the Apatani tribe and the Ziro Music Festival", whyFamous: "Apatani tribe and Ziro Music Festival", tags: ["culture", "festival", "hills"], imageQuery: "Ziro Valley" },
  { name: "Chopta", state: "Uttarakhand", description: "Known as the 'Mini Switzerland of India' for its meadows and trekking trails", whyFamous: "Meadows and treks", tags: ["hills", "trek", "summer"], imageQuery: "Chopta Uttarakhand" },
  { name: "Badami", state: "Karnataka", description: "Ancient rock-cut temples and historical sites", whyFamous: "Rock-cut temples", tags: ["history", "temples"], imageQuery: "Badami temples" },
  { name: "Hampi", state: "Karnataka", description: "UNESCO World Heritage site with ruins of Vijayanagara Empire", whyFamous: "Vijayanagara ruins", tags: ["history", "unesco"], imageQuery: "Hampi ruins" },
  { name: "Gokarna", state: "Karnataka", description: "Peaceful beaches and temples", whyFamous: "Beaches and temples", tags: ["beach", "relax"], imageQuery: "Gokarna beach" },
  { name: "Dholavira", state: "Gujarat", description: "Ancient Harappan city ruins", whyFamous: "Harappan ruins", tags: ["history", "archaeology"], imageQuery: "Dholavira ruins" },
  { name: "Kanha National Park", state: "Madhya Pradesh", description: "Rich biodiversity and tiger sightings", whyFamous: "Tigers and wildlife", tags: ["wildlife", "forest"], imageQuery: "Kanha National Park" },
  { name: "Bundi", state: "Rajasthan", description: "Historic forts and palaces with intricate frescoes", whyFamous: "Forts and frescoes", tags: ["history", "forts"], imageQuery: "Bundi Rajasthan" },
  { name: "Sundarbans", state: "West Bengal", description: "Largest mangrove forest and tiger reserve", whyFamous: "Mangroves and tigers", tags: ["wildlife", "forest", "mangrove"], imageQuery: "Sundarbans" },
  { name: "Mawlynnong", state: "Meghalaya", description: "Asia's cleanest village with bamboo bridges and waterfalls", whyFamous: "Cleanest village, living root bridges", tags: ["culture", "nature", "village"], imageQuery: "Mawlynnong" },
  { name: "Nubra Valley", state: "Jammu & Kashmir", description: "High-altitude desert with sand dunes and Bactrian camels", whyFamous: "Sand dunes and camels", tags: ["hills", "desert", "adventure"], imageQuery: "Nubra Valley" },
  { name: "Coorg", state: "Karnataka", description: "Known for coffee plantations and scenic landscapes", whyFamous: "Coffee plantations", tags: ["hills", "coffee", "nature"], imageQuery: "Coorg coffee hills" },
  // --- Added more curated hidden gems ---
  { name: "Spiti Valley", state: "Himachal Pradesh", description: "Cold desert valley with monasteries and stark landscapes", whyFamous: "Monasteries, high-altitude desert", tags: ["hills", "desert", "trek"], imageQuery: "Spiti Valley" },
  { name: "Zanskar Valley", state: "Ladakh", description: "Remote valley famous for frozen river trek and monasteries", whyFamous: "Chadar trek, monasteries", tags: ["hills", "trek", "adventure"], imageQuery: "Zanskar Valley" },
  { name: "Gurez Valley", state: "Jammu & Kashmir", description: "Pristine valley near LOC with wooden homes and meadows", whyFamous: "Scenic meadows, wooden architecture", tags: ["hills", "nature"], imageQuery: "Gurez Valley" },
  { name: "Majuli", state: "Assam", description: "World's largest river island with vibrant neo-Vaishnavite culture", whyFamous: "River island culture, satras", tags: ["culture", "river", "island"], imageQuery: "Majuli Assam" },
  { name: "Dzukou Valley", state: "Nagaland", description: "Rolling meadows and seasonal blooms on the Nagaland-Manipur border", whyFamous: "Seasonal flowers, trekking", tags: ["hills", "flowers", "trek"], imageQuery: "Dzukou Valley" },
  { name: "Khonoma", state: "Nagaland", description: "India's first green village known for community conservation", whyFamous: "Eco-tourism, Angami heritage", tags: ["culture", "village", "nature"], imageQuery: "Khonoma village" },
  { name: "Kaas Plateau", state: "Maharashtra", description: "UNESCO-listed plateau famous for wildflower bloom in monsoon", whyFamous: "Monsoon flowers", tags: ["flowers", "monsoon", "nature"], imageQuery: "Kaas Plateau" },
  { name: "Valley of Flowers", state: "Uttarakhand", description: "Alpine valley carpeted with flowers during summer", whyFamous: "Alpine blooms, UNESCO park", tags: ["flowers", "trek", "summer"], imageQuery: "Valley of Flowers Uttarakhand" },
  { name: "Lonar Crater", state: "Maharashtra", description: "Ancient meteor impact crater with a saline soda lake", whyFamous: "Meteor crater lake", tags: ["geology", "lake"], imageQuery: "Lonar crater lake" },
  { name: "Araku Valley", state: "Andhra Pradesh", description: "Coffee country with tribal culture and lush valleys", whyFamous: "Coffee, tribal culture", tags: ["hills", "coffee", "culture"], imageQuery: "Araku Valley" },
  { name: "Chitrakote Falls", state: "Chhattisgarh", description: "India's Niagara on the Indravati river", whyFamous: "Broad waterfall, monsoon", tags: ["waterfall", "monsoon", "nature"], imageQuery: "Chitrakote Falls" },
  { name: "Sandakphu", state: "West Bengal", description: "Highest point of Bengal with views of four 8000ers", whyFamous: "Himalayan views, trekking", tags: ["hills", "trek"], imageQuery: "Sandakphu" },
  { name: "Pangong Lake", state: "Ladakh", description: "High-altitude lake with changing hues across seasons", whyFamous: "Turquoise lake, stark mountains", tags: ["lake", "desert", "nature"], imageQuery: "Pangong Lake" },
  { name: "Patan Rani ki Vav", state: "Gujarat", description: "Intricate stepwell and UNESCO site at Patan", whyFamous: "Rani ki Vav stepwell", tags: ["history", "unesco", "architecture"], imageQuery: "Rani ki Vav Patan" },
]

export function getHiddenGems() {
  return HIDDEN_GEMS.map(g => ({ ...g, slug: slugify(`${g.name}-${g.state || ''}`) }))
}

export function findHiddenGem(slug) {
  return getHiddenGems().find(g => g.slug === slug)
}

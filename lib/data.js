// Data for destinations, adventures, and handicrafts

export const destinations = [
  // Rajasthan
  {
    id: "1",
    name: "Jaipur",
    state: "Rajasthan",
    country: "India",
    description: "The Pink City known for its magnificent palaces, forts, and vibrant culture.",
    image_url: "/jaipur-pink-city-hawa-mahal-palace.jpg",
    latitude: 26.9124,
    longitude: 75.7873,
    is_popular: true,
    best_time: "October to March",
    famous_for: ["Hawa Mahal", "City Palace", "Amber Fort", "Jantar Mantar"],
    hotels: [
      {
        id: "h1",
        name: "Taj Rambagh Palace",
        type: "Luxury",
        rating: 5,
        price_range: "₹25,000-50,000",
        amenities: ["Palace Heritage", "Spa", "Fine Dining", "Gardens"],
        image_url: "/luxury-hotel-exterior.png",
      },
      {
        id: "h2",
        name: "Hotel Pearl Palace",
        type: "Heritage",
        rating: 4,
        price_range: "₹3,000-8,000",
        amenities: ["Heritage", "Rooftop Restaurant", "WiFi", "AC"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f1",
        name: "Dal Baati Churma",
        description: "Traditional Rajasthani dish with lentils, wheat balls, and sweet crumbs",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/dal-baati-churma-rajasthani-food.jpg",
      },
      {
        id: "f2",
        name: "Laal Maas",
        description: "Spicy mutton curry cooked with red chilies and yogurt",
        type: "Non-Vegetarian",
        spice_level: "Very Hot",
        image_url: "/laal-maas-spicy-mutton-curry.jpg",
      },
    ],
  },
  {
    id: "2",
    name: "Udaipur",
    state: "Rajasthan",
    country: "India",
    description: "City of Lakes with beautiful palaces and romantic ambiance.",
    image_url: "/udaipur-city-palace-lake-pichola-sunset.jpg",
    latitude: 24.5854,
    longitude: 73.7125,
    is_popular: true,
    best_time: "September to March",
    famous_for: ["City Palace", "Lake Pichola", "Jag Mandir", "Saheliyon Ki Bari"],
    hotels: [
      {
        id: "h3",
        name: "The Oberoi Udaivilas",
        type: "Luxury",
        rating: 5,
        price_range: "₹40,000-80,000",
        amenities: ["Lake View", "Spa", "Heritage", "Fine Dining"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f3",
        name: "Gatte ki Sabzi",
        description: "Gram flour dumplings in spicy yogurt curry",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/gatte-ki-sabzi-rajasthani-curry.jpg",
      },
    ],
  },

  // Goa
  {
    id: "3",
    name: "Goa",
    state: "Goa",
    country: "India",
    description: "Beautiful beaches, Portuguese colonial architecture, and vibrant nightlife.",
    image_url: "/goa-beach-sunset-palm-trees-baga-calangute.jpg",
    latitude: 15.2993,
    longitude: 74.124,
    is_popular: true,
    best_time: "November to February",
    famous_for: ["Baga Beach", "Calangute Beach", "Old Goa Churches", "Dudhsagar Falls"],
    hotels: [
      {
        id: "h4",
        name: "Taj Exotica Resort & Spa",
        type: "Beach Resort",
        rating: 5,
        price_range: "₹15,000-30,000",
        amenities: ["Beach Access", "Spa", "Pool", "Water Sports"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f4",
        name: "Fish Curry Rice",
        description: "Goan fish curry with coconut milk served with rice",
        type: "Non-Vegetarian",
        spice_level: "Medium",
        image_url: "/goan-fish-curry-rice-coconut.jpg",
      },
      {
        id: "f5",
        name: "Bebinca",
        description: "Traditional Goan layered dessert",
        type: "Vegetarian",
        spice_level: "Sweet",
        image_url: "/bebinca-goan-dessert-layered.jpg",
      },
    ],
  },

  // Kerala
  {
    id: "4",
    name: "Munnar",
    state: "Kerala",
    country: "India",
    description: "Hill station famous for tea plantations and scenic beauty.",
    image_url: "/munnar-tea-plantations-hills-mist-kerala.jpg",
    latitude: 10.0889,
    longitude: 77.0595,
    is_popular: true,
    best_time: "September to March",
    famous_for: ["Tea Gardens", "Eravikulam National Park", "Mattupetty Dam", "Top Station"],
    hotels: [
      {
        id: "h5",
        name: "Windermere Estate",
        type: "Plantation Stay",
        rating: 4,
        price_range: "₹8,000-15,000",
        amenities: ["Tea Estate", "Nature Walks", "Organic Food", "Mountain View"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f6",
        name: "Kerala Sadya",
        description: "Traditional vegetarian feast served on banana leaf",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },
  {
    id: "5",
    name: "Alleppey",
    state: "Kerala",
    country: "India",
    description: "Venice of the East famous for backwaters and houseboats.",
    image_url: "/alleppey-backwaters-houseboat-kerala.jpg",
    latitude: 9.4981,
    longitude: 76.3388,
    is_popular: true,
    best_time: "November to February",
    famous_for: ["Backwaters", "Houseboats", "Vembanad Lake", "Kumarakom Bird Sanctuary"],
    hotels: [
      {
        id: "h6",
        name: "Luxury Houseboat",
        type: "Houseboat",
        rating: 4,
        price_range: "₹12,000-25,000",
        amenities: ["Backwater View", "Traditional Cuisine", "AC", "Private Deck"],
        image_url: "/kerala-backwaters-houseboat.jpg",
      },
    ],
    food: [
      {
        id: "f7",
        name: "Karimeen Fish Curry",
        description: "Pearl spot fish curry cooked in coconut milk",
        type: "Non-Vegetarian",
        spice_level: "Medium",
        image_url: "/karimeen-fish-curry-kerala-coconut.jpg",
      },
    ],
  },

  // Tamil Nadu
  {
    id: "6",
    name: "Ooty",
    state: "Tamil Nadu",
    country: "India",
    description: "Queen of Hill Stations with pleasant climate and beautiful gardens.",
    image_url: "/manali-mountains-snow.jpg",
    latitude: 11.4064,
    longitude: 76.6932,
    is_popular: true,
    best_time: "April to June, September to November",
    famous_for: ["Botanical Gardens", "Ooty Lake", "Nilgiri Mountain Railway", "Doddabetta Peak"],
    hotels: [
      {
        id: "h7",
        name: "Taj Savoy Hotel",
        type: "Heritage",
        rating: 4,
        price_range: "₹10,000-20,000",
        amenities: ["Heritage", "Garden View", "Spa", "Fine Dining"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f8",
        name: "Chettinad Chicken",
        description: "Spicy chicken curry from Chettinad region",
        type: "Non-Vegetarian",
        spice_level: "Very Hot",
        image_url: "/laal-maas-spicy-mutton-curry.jpg",
      },
    ],
  },
  {
    id: "7",
    name: "Mahabalipuram",
    state: "Tamil Nadu",
    country: "India",
    description: "Ancient port city famous for rock-cut temples and sculptures.",
    image_url: "/taj-mahal-agra.jpg",
    latitude: 12.6269,
    longitude: 80.1928,
    is_popular: false,
    best_time: "November to February",
    famous_for: ["Shore Temple", "Five Rathas", "Arjuna's Penance", "Krishna's Butter Ball"],
    hotels: [
      {
        id: "h8",
        name: "Radisson Blu Resort Temple Bay",
        type: "Beach Resort",
        rating: 4,
        price_range: "₹8,000-15,000",
        amenities: ["Beach Access", "Pool", "Spa", "Heritage Tours"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f9",
        name: "Masala Dosa",
        description: "Crispy rice crepe with spiced potato filling",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // Karnataka
  {
    id: "8",
    name: "Mysore",
    state: "Karnataka",
    country: "India",
    description: "City of Palaces known for its royal heritage and silk sarees.",
    image_url: "/jaipur-pink-city-palace.png",
    latitude: 12.2958,
    longitude: 76.6394,
    is_popular: true,
    best_time: "October to March",
    famous_for: ["Mysore Palace", "Chamundi Hills", "Brindavan Gardens", "St. Philomena's Church"],
    hotels: [
      {
        id: "h9",
        name: "Lalitha Mahal Palace Hotel",
        type: "Palace Heritage",
        rating: 4,
        price_range: "₹12,000-25,000",
        amenities: ["Palace Heritage", "Royal Dining", "Gardens", "Museum"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f10",
        name: "Mysore Pak",
        description: "Traditional sweet made with gram flour, sugar, and ghee",
        type: "Vegetarian",
        spice_level: "Sweet",
        image_url: "/agra-petha-sweet-ash-gourd.jpg",
      },
    ],
  },
  {
    id: "9",
    name: "Hampi",
    state: "Karnataka",
    country: "India",
    description: "UNESCO World Heritage Site with ancient ruins and temples.",
    image_url: "/taj-mahal-agra.jpg",
    latitude: 15.335,
    longitude: 76.46,
    is_popular: false,
    best_time: "October to February",
    famous_for: ["Virupaksha Temple", "Hampi Bazaar", "Lotus Mahal", "Elephant Stables"],
    hotels: [
      {
        id: "h10",
        name: "Evolve Back Hampi",
        type: "Luxury Resort",
        rating: 5,
        price_range: "₹20,000-40,000",
        amenities: ["Heritage Design", "Spa", "Pool", "Cultural Programs"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f11",
        name: "Bisi Bele Bath",
        description: "Spicy rice dish with lentils and vegetables",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // Andhra Pradesh
  {
    id: "10",
    name: "Tirupati",
    state: "Andhra Pradesh",
    country: "India",
    description: "Sacred pilgrimage destination famous for Venkateswara Temple.",
    image_url: "/taj-mahal-agra.jpg",
    latitude: 13.6288,
    longitude: 79.4192,
    is_popular: true,
    best_time: "September to March",
    famous_for: ["Tirumala Venkateswara Temple", "Sri Vari Museum", "Chandragiri Fort", "Talakona Waterfalls"],
    hotels: [
      {
        id: "h11",
        name: "TTD Guest House",
        type: "Pilgrimage",
        rating: 3,
        price_range: "₹2,000-5,000",
        amenities: ["Temple Proximity", "Vegetarian Food", "Dharshan Booking", "AC"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f12",
        name: "Tirupati Laddu",
        description: "Sacred sweet prasadam from Venkateswara Temple",
        type: "Vegetarian",
        spice_level: "Sweet",
        image_url: "/agra-petha-sweet-ash-gourd.jpg",
      },
    ],
  },

  // Telangana
  {
    id: "11",
    name: "Hyderabad",
    state: "Telangana",
    country: "India",
    description: "City of Nizams famous for biryani, pearls, and IT industry.",
    image_url: "/jaipur-pink-city-palace.png",
    latitude: 17.385,
    longitude: 78.4867,
    is_popular: true,
    best_time: "November to February",
    famous_for: ["Charminar", "Golconda Fort", "Ramoji Film City", "Hussain Sagar Lake"],
    hotels: [
      {
        id: "h12",
        name: "Taj Falaknuma Palace",
        type: "Palace Heritage",
        rating: 5,
        price_range: "₹30,000-60,000",
        amenities: ["Nizam Heritage", "Royal Dining", "Spa", "City View"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f13",
        name: "Hyderabadi Biryani",
        description: "Aromatic rice dish with meat cooked in dum style",
        type: "Non-Vegetarian",
        spice_level: "Medium",
        image_url: "/laal-maas-spicy-mutton-curry.jpg",
      },
    ],
  },

  // Maharashtra
  {
    id: "12",
    name: "Mumbai",
    state: "Maharashtra",
    country: "India",
    description: "Financial capital of India and Bollywood hub.",
    image_url: "/goa-beach-sunset.jpg",
    latitude: 19.076,
    longitude: 72.8777,
    is_popular: true,
    best_time: "November to February",
    famous_for: ["Gateway of India", "Marine Drive", "Bollywood", "Elephanta Caves"],
    hotels: [
      {
        id: "h13",
        name: "The Taj Mahal Palace",
        type: "Heritage Luxury",
        rating: 5,
        price_range: "₹25,000-50,000",
        amenities: ["Heritage", "Sea View", "Fine Dining", "Spa"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f14",
        name: "Vada Pav",
        description: "Mumbai's iconic street food - spiced potato fritter in bread",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },
  {
    id: "13",
    name: "Lonavala",
    state: "Maharashtra",
    country: "India",
    description: "Hill station near Mumbai famous for scenic valleys and waterfalls.",
    image_url: "/manali-mountains-snow.jpg",
    latitude: 18.7537,
    longitude: 73.4068,
    is_popular: false,
    best_time: "June to September (Monsoon)",
    famous_for: ["Tiger's Leap", "Bhushi Dam", "Karla Caves", "Lonavala Lake"],
    hotels: [
      {
        id: "h14",
        name: "Fariyas Resort Lonavala",
        type: "Hill Resort",
        rating: 4,
        price_range: "₹8,000-15,000",
        amenities: ["Valley View", "Pool", "Spa", "Adventure Sports"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f15",
        name: "Chikki",
        description: "Traditional sweet made with jaggery and nuts",
        type: "Vegetarian",
        spice_level: "Sweet",
        image_url: "/agra-petha-sweet-ash-gourd.jpg",
      },
    ],
  },

  // Gujarat
  {
    id: "14",
    name: "Ahmedabad",
    state: "Gujarat",
    country: "India",
    description: "UNESCO World Heritage City known for textile industry and Gandhi Ashram.",
    image_url: "/taj-mahal-agra.jpg",
    latitude: 23.0225,
    longitude: 72.5714,
    is_popular: false,
    best_time: "November to February",
    famous_for: ["Sabarmati Ashram", "Adalaj Stepwell", "Kankaria Lake", "Sidi Saiyyed Mosque"],
    hotels: [
      {
        id: "h15",
        name: "Hyatt Regency Ahmedabad",
        type: "Business Hotel",
        rating: 4,
        price_range: "₹8,000-15,000",
        amenities: ["Business Center", "Pool", "Spa", "Fine Dining"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f16",
        name: "Gujarati Thali",
        description: "Traditional vegetarian platter with variety of dishes",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // Madhya Pradesh
  {
    id: "15",
    name: "Khajuraho",
    state: "Madhya Pradesh",
    country: "India",
    description: "UNESCO World Heritage Site famous for ancient temples with intricate sculptures.",
    image_url: "/taj-mahal-agra.jpg",
    latitude: 24.8318,
    longitude: 79.9199,
    is_popular: false,
    best_time: "October to March",
    famous_for: ["Khajuraho Temples", "Light and Sound Show", "Panna National Park", "Raneh Falls"],
    hotels: [
      {
        id: "h16",
        name: "The Lalit Temple View Khajuraho",
        type: "Heritage Resort",
        rating: 4,
        price_range: "₹10,000-20,000",
        amenities: ["Temple View", "Pool", "Spa", "Cultural Programs"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f17",
        name: "Bhutte ka Kees",
        description: "Grated corn cooked with spices and milk",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // Uttar Pradesh
  {
    id: "16",
    name: "Agra",
    state: "Uttar Pradesh",
    country: "India",
    description: "Home to the iconic Taj Mahal, one of the Seven Wonders of the World.",
    image_url: "/taj-mahal-agra-sunrise-marble-monument.jpg",
    latitude: 27.1767,
    longitude: 78.0081,
    is_popular: true,
    best_time: "October to March",
    famous_for: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Mehtab Bagh"],
    hotels: [
      {
        id: "h17",
        name: "The Oberoi Amarvilas",
        type: "Luxury Resort",
        rating: 5,
        price_range: "₹40,000-80,000",
        amenities: ["Taj View", "Spa", "Fine Dining", "Heritage Tours"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f18",
        name: "Petha",
        description: "Traditional sweet made from ash gourd",
        type: "Vegetarian",
        spice_level: "Sweet",
        image_url: "/agra-petha-sweet-ash-gourd.jpg",
      },
    ],
  },
  {
    id: "17",
    name: "Varanasi",
    state: "Uttar Pradesh",
    country: "India",
    description: "One of the oldest cities in the world, spiritual capital of India.",
    image_url: "/alleppey-backwaters-houseboat-kerala.jpg",
    latitude: 25.3176,
    longitude: 82.9739,
    is_popular: true,
    best_time: "October to March",
    famous_for: ["Dashashwamedh Ghat", "Kashi Vishwanath Temple", "Ganga Aarti", "Sarnath"],
    hotels: [
      {
        id: "h18",
        name: "BrijRama Palace",
        type: "Heritage",
        rating: 4,
        price_range: "₹8,000-15,000",
        amenities: ["Ganga View", "Heritage", "Traditional", "Spiritual Tours"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f19",
        name: "Banarasi Paan",
        description: "Betel leaf with various fillings",
        type: "Vegetarian",
        spice_level: "Mild",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // Himachal Pradesh
  {
    id: "18",
    name: "Manali",
    state: "Himachal Pradesh",
    country: "India",
    description: "Scenic hill station with snow-capped mountains and adventure sports.",
    image_url: "/manali-mountains-snow.jpg",
    latitude: 32.2396,
    longitude: 77.1887,
    is_popular: true,
    best_time: "March to June, October to February",
    famous_for: ["Rohtang Pass", "Solang Valley", "Hadimba Temple", "Old Manali"],
    hotels: [
      {
        id: "h19",
        name: "The Himalayan",
        type: "Mountain Resort",
        rating: 4,
        price_range: "₹12,000-25,000",
        amenities: ["Mountain View", "Spa", "Adventure Sports", "Bonfire"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f20",
        name: "Siddu",
        description: "Steamed bread stuffed with poppy seeds or walnuts",
        type: "Vegetarian",
        spice_level: "Mild",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },
  {
    id: "19",
    name: "Shimla",
    state: "Himachal Pradesh",
    country: "India",
    description: "Former British summer capital with colonial architecture and toy train.",
    image_url: "/manali-mountains-snow.jpg",
    latitude: 31.1048,
    longitude: 77.1734,
    is_popular: true,
    best_time: "March to June, September to November",
    famous_for: ["Mall Road", "Ridge", "Christ Church", "Toy Train"],
    hotels: [
      {
        id: "h20",
        name: "Wildflower Hall",
        type: "Luxury Mountain Resort",
        rating: 5,
        price_range: "₹25,000-50,000",
        amenities: ["Mountain View", "Spa", "Fine Dining", "Adventure Activities"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f21",
        name: "Chana Madra",
        description: "Chickpeas cooked in yogurt-based curry",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // Uttarakhand
  {
    id: "20",
    name: "Rishikesh",
    state: "Uttarakhand",
    country: "India",
    description: "Yoga capital of the world on the banks of Ganges.",
    image_url: "/alleppey-backwaters-houseboat-kerala.jpg",
    latitude: 30.0869,
    longitude: 78.2676,
    is_popular: true,
    best_time: "February to May, September to November",
    famous_for: ["Laxman Jhula", "Ram Jhula", "Beatles Ashram", "River Rafting"],
    hotels: [
      {
        id: "h21",
        name: "Ananda in the Himalayas",
        type: "Wellness Resort",
        rating: 5,
        price_range: "₹30,000-60,000",
        amenities: ["Spa", "Yoga", "Ayurveda", "Mountain View"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f22",
        name: "Aloo ke Gutke",
        description: "Spiced potatoes cooked with local herbs",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // West Bengal
  {
    id: "21",
    name: "Darjeeling",
    state: "West Bengal",
    country: "India",
    description: "Famous for tea gardens, mountain railways, and Kanchenjunga views.",
    image_url: "/munnar-tea-plantations-hills-mist-kerala.jpg",
    latitude: 27.036,
    longitude: 88.2627,
    is_popular: true,
    best_time: "March to May, October to December",
    famous_for: ["Tiger Hill", "Darjeeling Himalayan Railway", "Tea Gardens", "Peace Pagoda"],
    hotels: [
      {
        id: "h22",
        name: "Windamere Hotel",
        type: "Colonial Heritage",
        rating: 4,
        price_range: "₹8,000-15,000",
        amenities: ["Heritage", "Mountain View", "Tea Garden", "Colonial Charm"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f23",
        name: "Momos",
        description: "Steamed dumplings with meat or vegetable filling",
        type: "Mixed",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },
  {
    id: "22",
    name: "Kolkata",
    state: "West Bengal",
    country: "India",
    description: "Cultural capital of India known for literature, art, and sweets.",
    image_url: "/jaipur-pink-city-palace.png",
    latitude: 22.5726,
    longitude: 88.3639,
    is_popular: true,
    best_time: "October to March",
    famous_for: ["Victoria Memorial", "Howrah Bridge", "Dakshineswar Temple", "Park Street"],
    hotels: [
      {
        id: "h23",
        name: "The Oberoi Grand",
        type: "Heritage Luxury",
        rating: 5,
        price_range: "₹15,000-30,000",
        amenities: ["Heritage", "Fine Dining", "Spa", "Cultural Tours"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f24",
        name: "Rosogolla",
        description: "Spongy sweet balls in sugar syrup",
        type: "Vegetarian",
        spice_level: "Sweet",
        image_url: "/agra-petha-sweet-ash-gourd.jpg",
      },
    ],
  },

  // Punjab
  {
    id: "23",
    name: "Amritsar",
    state: "Punjab",
    country: "India",
    description: "Holy city of Sikhs, home to the Golden Temple.",
    image_url: "/taj-mahal-agra.jpg",
    latitude: 31.634,
    longitude: 74.8723,
    is_popular: true,
    best_time: "November to March",
    famous_for: ["Golden Temple", "Jallianwala Bagh", "Wagah Border", "Partition Museum"],
    hotels: [
      {
        id: "h24",
        name: "Taj Swarna Amritsar",
        type: "Luxury Hotel",
        rating: 5,
        price_range: "₹12,000-25,000",
        amenities: ["Temple View", "Spa", "Fine Dining", "Cultural Programs"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f25",
        name: "Amritsari Kulcha",
        description: "Stuffed bread served with chole and lassi",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // Haryana
  {
    id: "24",
    name: "Kurukshetra",
    state: "Haryana",
    country: "India",
    description: "Land of Bhagavad Gita and ancient battlefield of Mahabharata.",
    image_url: "/taj-mahal-agra.jpg",
    latitude: 29.9693,
    longitude: 76.8783,
    is_popular: false,
    best_time: "October to March",
    famous_for: ["Brahma Sarovar", "Jyotisar", "Kurukshetra Museum", "Sannihit Sarovar"],
    hotels: [
      {
        id: "h25",
        name: "Hotel Noor Mahal",
        type: "Heritage Hotel",
        rating: 3,
        price_range: "₹4,000-8,000",
        amenities: ["Heritage", "Restaurant", "AC", "Pilgrimage Tours"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f26",
        name: "Bajra Khichdi",
        description: "Pearl millet cooked with lentils and spices",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // Delhi
  {
    id: "25",
    name: "Delhi",
    state: "Delhi",
    country: "India",
    description: "Capital of India with rich history and modern infrastructure.",
    image_url: "/jaipur-pink-city-palace.png",
    latitude: 28.7041,
    longitude: 77.1025,
    is_popular: true,
    best_time: "October to March",
    famous_for: ["Red Fort", "India Gate", "Qutub Minar", "Lotus Temple"],
    hotels: [
      {
        id: "h26",
        name: "The Imperial New Delhi",
        type: "Heritage Luxury",
        rating: 5,
        price_range: "₹20,000-40,000",
        amenities: ["Heritage", "Fine Dining", "Spa", "Business Center"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f27",
        name: "Chole Bhature",
        description: "Spicy chickpeas with fried bread",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // Jammu & Kashmir
  {
    id: "26",
    name: "Srinagar",
    state: "Jammu & Kashmir",
    country: "India",
    description: "Summer capital of Kashmir known for Dal Lake and houseboats.",
    image_url: "/kerala-backwaters-houseboat.jpg",
    latitude: 34.0837,
    longitude: 74.7973,
    is_popular: true,
    best_time: "March to October",
    famous_for: ["Dal Lake", "Shalimar Bagh", "Nishat Bagh", "Shankaracharya Temple"],
    hotels: [
      {
        id: "h27",
        name: "Luxury Houseboat Dal Lake",
        type: "Houseboat",
        rating: 4,
        price_range: "₹8,000-20,000",
        amenities: ["Lake View", "Traditional Cuisine", "Shikara Rides", "Heating"],
        image_url: "/kerala-backwaters-houseboat.jpg",
      },
    ],
    food: [
      {
        id: "f28",
        name: "Rogan Josh",
        description: "Aromatic lamb curry cooked with Kashmiri spices",
        type: "Non-Vegetarian",
        spice_level: "Medium",
        image_url: "/laal-maas-spicy-mutton-curry.jpg",
      },
    ],
  },

  // Ladakh
  {
    id: "27",
    name: "Leh",
    state: "Ladakh",
    country: "India",
    description: "High-altitude desert known for monasteries and adventure sports.",
    image_url: "/manali-mountains-snow.jpg",
    latitude: 34.1526,
    longitude: 77.5771,
    is_popular: true,
    best_time: "May to September",
    famous_for: ["Pangong Lake", "Nubra Valley", "Hemis Monastery", "Khardung La Pass"],
    hotels: [
      {
        id: "h28",
        name: "The Grand Dragon Ladakh",
        type: "Luxury Hotel",
        rating: 4,
        price_range: "₹15,000-30,000",
        amenities: ["Mountain View", "Oxygen Support", "Spa", "Local Cuisine"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f29",
        name: "Thukpa",
        description: "Tibetan noodle soup with vegetables or meat",
        type: "Mixed",
        spice_level: "Mild",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // Assam
  {
    id: "28",
    name: "Guwahati",
    state: "Assam",
    country: "India",
    description: "Gateway to Northeast India, known for Kamakhya Temple and tea.",
    image_url: "/taj-mahal-agra.jpg",
    latitude: 26.1445,
    longitude: 91.7362,
    is_popular: false,
    best_time: "October to April",
    famous_for: ["Kamakhya Temple", "Brahmaputra River", "Assam State Museum", "Umananda Island"],
    hotels: [
      {
        id: "h29",
        name: "Vivanta Guwahati",
        type: "Business Hotel",
        rating: 4,
        price_range: "₹8,000-15,000",
        amenities: ["River View", "Spa", "Business Center", "Local Cuisine"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f30",
        name: "Assam Laksa",
        description: "Fish curry with rice noodles and herbs",
        type: "Non-Vegetarian",
        spice_level: "Medium",
        image_url: "/goan-fish-curry-rice-coconut.jpg",
      },
    ],
  },

  // Odisha
  {
    id: "29",
    name: "Puri",
    state: "Odisha",
    country: "India",
    description: "Holy city famous for Jagannath Temple and golden beaches.",
    image_url: "/taj-mahal-agra.jpg",
    latitude: 19.8135,
    longitude: 85.8312,
    is_popular: true,
    best_time: "October to February",
    famous_for: ["Jagannath Temple", "Puri Beach", "Rath Yatra", "Konark Sun Temple"],
    hotels: [
      {
        id: "h30",
        name: "Mayfair Heritage",
        type: "Heritage Beach Resort",
        rating: 4,
        price_range: "₹10,000-20,000",
        amenities: ["Beach Access", "Heritage", "Spa", "Temple Tours"],
        image_url: "/luxury-resort.png",
      },
    ],
    food: [
      {
        id: "f31",
        name: "Mahaprasad",
        description: "Sacred food offering from Jagannath Temple",
        type: "Vegetarian",
        spice_level: "Mild",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },

  // Jharkhand
  {
    id: "30",
    name: "Ranchi",
    state: "Jharkhand",
    country: "India",
    description: "City of waterfalls and tribal culture.",
    image_url: "/manali-mountains-snow.jpg",
    latitude: 23.3441,
    longitude: 85.3096,
    is_popular: false,
    best_time: "October to March",
    famous_for: ["Hundru Falls", "Rock Garden", "Jagannath Temple", "Tribal Museum"],
    hotels: [
      {
        id: "h31",
        name: "Radisson Blu Hotel Ranchi",
        type: "Business Hotel",
        rating: 4,
        price_range: "₹6,000-12,000",
        amenities: ["Business Center", "Pool", "Spa", "Multi-cuisine"],
        image_url: "/luxury-hotel-exterior.png",
      },
    ],
    food: [
      {
        id: "f32",
        name: "Litti Chokha",
        description: "Roasted wheat balls with mashed vegetables",
        type: "Vegetarian",
        spice_level: "Medium",
        image_url: "/appam-stew-kerala-breakfast.jpg",
      },
    ],
  },
]

export const adventureActivities = [
  {
    id: "adv1",
    name: "River Rafting in Rishikesh",
    location: "Rishikesh, Uttarakhand",
    description: "Experience thrilling white water rafting on the holy Ganges",
    difficulty: "Medium",
    duration: "3-4 hours",
    price: "₹1,500-3,000",
    image_url: "/alleppey-backwaters-houseboat-kerala.jpg",
    best_time: "March to June, September to November",
  },
  {
    id: "adv2",
    name: "Paragliding in Manali",
    location: "Solang Valley, Manali",
    description: "Soar through the skies with stunning Himalayan views",
    difficulty: "Easy",
    duration: "30-45 minutes",
    price: "₹2,500-4,000",
    image_url: "/manali-mountains-snow.jpg",
    best_time: "April to June, September to November",
  },
  {
    id: "adv3",
    name: "Scuba Diving in Goa",
    location: "Grande Island, Goa",
    description: "Explore underwater marine life in Arabian Sea",
    difficulty: "Easy",
    duration: "4-5 hours",
    price: "₹3,500-5,000",
    image_url: "/goa-beach-sunset.jpg",
    best_time: "October to May",
  },
  {
    id: "adv4",
    name: "Trekking in Himachal",
    location: "Triund, Dharamshala",
    description: "Trek through pine forests to reach scenic meadows",
    difficulty: "Medium",
    duration: "2 days",
    price: "₹2,000-4,000",
    image_url: "/manali-mountains-snow.jpg",
    best_time: "March to June, September to November",
  },
  {
    id: "adv5",
    name: "Bungee Jumping in Rishikesh",
    location: "Jumpin Heights, Rishikesh",
    description: "Take a leap of faith from 83 meters height",
    difficulty: "Hard",
    duration: "2-3 hours",
    price: "₹3,500-4,500",
    image_url: "/alleppey-backwaters-houseboat-kerala.jpg",
    best_time: "March to June, September to November",
  },
  {
    id: "adv6",
    name: "Desert Safari in Rajasthan",
    location: "Sam Sand Dunes, Jaisalmer",
    description: "Camel safari through golden sand dunes",
    difficulty: "Easy",
    duration: "Half day to 2 days",
    price: "₹1,500-8,000",
    image_url: "/jaipur-pink-city-palace.png",
    best_time: "October to March",
  },
  {
    id: "adv7",
    name: "Rock Climbing in Hampi",
    location: "Hampi, Karnataka",
    description: "Scale ancient boulders and rock formations",
    difficulty: "Hard",
    duration: "4-6 hours",
    price: "₹2,000-4,000",
    image_url: "/taj-mahal-agra.jpg",
    best_time: "October to March",
  },
  {
    id: "adv8",
    name: "Hot Air Ballooning in Pushkar",
    location: "Pushkar, Rajasthan",
    description: "Float over the desert landscape in a hot air balloon",
    difficulty: "Easy",
    duration: "1-2 hours",
    price: "₹8,000-12,000",
    image_url: "/jaipur-pink-city-hawa-mahal-palace.jpg",
    best_time: "October to March",
  },
  {
    id: "adv9",
    name: "White Water Rafting in Coorg",
    location: "Coorg, Karnataka",
    description: "Navigate through rapids in the Western Ghats",
    difficulty: "Medium",
    duration: "3-4 hours",
    price: "₹2,500-4,000",
    image_url: "/munnar-tea-plantations-hills-mist-kerala.jpg",
    best_time: "June to September",
  },
  {
    id: "adv10",
    name: "Skiing in Gulmarg",
    location: "Gulmarg, Jammu & Kashmir",
    description: "Ski down the slopes of the Himalayas",
    difficulty: "Medium",
    duration: "Full day",
    price: "₹3,000-6,000",
    image_url: "/manali-mountains-snow.jpg",
    best_time: "December to March",
  },
  {
    id: "adv11",
    name: "Zip Lining in Munnar",
    location: "Munnar, Kerala",
    description: "Fly through the tea plantations on a zip line",
    difficulty: "Easy",
    duration: "1-2 hours",
    price: "₹1,500-2,500",
    image_url: "/munnar-tea-plantations-hills-mist-kerala.jpg",
    best_time: "September to May",
  },
  {
    id: "adv12",
    name: "Cave Exploration in Meghalaya",
    location: "Cherrapunji, Meghalaya",
    description: "Explore limestone caves and underground rivers",
    difficulty: "Hard",
    duration: "6-8 hours",
    price: "₹2,000-4,000",
    image_url: "/kerala-backwaters-houseboat.jpg",
    best_time: "October to April",
  },
]

export const handicrafts = [
  {
    id: "hc1",
    name: "Rajasthani Block Printing",
    origin: "Rajasthan",
    description: "Traditional textile printing using wooden blocks",
    category: "Textiles",
    image_url: "/jaipur-pink-city-palace.png",
    wikipedia_url: "https://en.wikipedia.org/wiki/Block_printing_on_textiles",
  },
  {
    id: "hc2",
    name: "Kashmir Pashmina",
    origin: "Kashmir",
    description: "Luxurious shawls made from finest cashmere wool",
    category: "Textiles",
    image_url: "/kerala-backwaters-houseboat.jpg",
    wikipedia_url: "https://en.wikipedia.org/wiki/Pashmina",
  },
  {
    id: "hc3",
    name: "Blue Pottery",
    origin: "Jaipur, Rajasthan",
    description: "Distinctive ceramic craft with blue and white patterns",
    category: "Pottery",
    image_url: "/jaipur-pink-city-palace.png",
    wikipedia_url: "https://en.wikipedia.org/wiki/Blue_pottery_of_Jaipur",
  },
  {
    id: "hc4",
    name: "Madhubani Painting",
    origin: "Bihar",
    description: "Folk art with geometric patterns and vibrant colors",
    category: "Paintings",
    image_url: "/taj-mahal-agra.jpg",
    wikipedia_url: "https://en.wikipedia.org/wiki/Madhubani_art",
  },
  {
    id: "hc5",
    name: "Bidriware",
    origin: "Karnataka",
    description: "Metal handicraft with zinc and copper alloy",
    category: "Metalwork",
    image_url: "/jaipur-pink-city-palace.png",
    wikipedia_url: "https://en.wikipedia.org/wiki/Bidriware",
  },
  {
    id: "hc6",
    name: "Warli Art",
    origin: "Maharashtra",
    description: "Tribal art using geometric shapes",
    category: "Paintings",
    image_url: "/goa-beach-sunset.jpg",
    wikipedia_url: "https://en.wikipedia.org/wiki/Warli_painting",
  },
  {
    id: "hc7",
    name: "Channapatna Toys",
    origin: "Karnataka",
    description: "Colorful wooden toys and dolls",
    category: "Woodwork",
    image_url: "/jaipur-pink-city-palace.png",
    wikipedia_url: "https://en.wikipedia.org/wiki/Channapatna_toys",
  },
  {
    id: "hc8",
    name: "Kundan Jewelry",
    origin: "Rajasthan",
    description: "Traditional gold jewelry with precious stones",
    category: "Jewelry",
    image_url: "/jaipur-pink-city-palace.png",
    wikipedia_url: "https://en.wikipedia.org/wiki/Kundan",
  },
]

export const getWeatherData = async (city) => {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=3ccb66e6b732454f861135624251309&q=${city}&aqi=yes`,
    )
    if (!response.ok) throw new Error("Weather data not available")
    return await response.json()
  } catch (error) {
    console.error("Weather API error:", error)
    return null
  }
}

export const getDestinations = () => destinations

export const getDestinationByName = (name) => {
  return destinations.find(
    (dest) =>
      dest.name.toLowerCase() === name.toLowerCase() ||
      dest.name.toLowerCase().replace(/\s+/g, "-") === name.toLowerCase(),
  )
}

export const searchDestinations = (query) => {
  const q = query.trim().toLowerCase()
  if (!q) return destinations
  return destinations.filter((d) =>
    d.name.toLowerCase().includes(q) ||
    d.state.toLowerCase().includes(q) ||
    d.description.toLowerCase().includes(q)
  )
}

export const getDestinationsByState = (state) => {
  return destinations.filter((dest) => dest.state.toLowerCase() === state.toLowerCase())
}

export const getAdventureActivities = () => adventureActivities

export const getHandicrafts = () => handicrafts

export const getHandicraftsByState = (state) => {
  return handicrafts.filter((hc) => hc.origin.toLowerCase() === state.toLowerCase())
}

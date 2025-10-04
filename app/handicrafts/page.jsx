"use client"

import { useState, useEffect } from "react"
import PexelsImage from "@/components/pexels-image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { BackButton } from "@/components/ui/back-button"
import { Search, ExternalLink, MapPin } from "lucide-react"

export default function HandicraftsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [handicrafts, setHandicrafts] = useState([])
  const [filteredHandicrafts, setFilteredHandicrafts] = useState([])

  useEffect(() => {
    // Mock handicrafts data (in real app, this would come from Wikipedia API)
    const mockHandicrafts = [
      {
        id: "1",
        name: "Rajasthani Block Printing",
        origin: "Rajasthan, India",
        description: "Traditional textile printing technique using wooden blocks with intricate patterns",
        history:
          "Block printing in Rajasthan dates back to the 12th century. The craft was brought to India by the Mughals and flourished in the royal courts. Artisans use hand-carved wooden blocks to create beautiful patterns on fabrics using natural dyes.",
        image: "/jaipur-pink-city-palace.png",
        materials: ["Cotton fabric", "Wooden blocks", "Natural dyes", "Printing paste"],
        priceRange: "₹500 - ₹5,000",
        difficulty: "Medium",
        category: "Textiles",
      },
      {
        id: "2",
        name: "Kashmir Pashmina",
        origin: "Kashmir, India",
        description: "Luxurious woolen shawls made from fine Pashmina wool",
        history:
          "Pashmina weaving has a centuries-old tradition in Kashmir. The wool is obtained from the Changthangi goat and hand woven by skilled artisans.",
        image: "/jaipur-pink-city-palace.png",
        materials: ["Pashmina wool", "Silk thread"],
        priceRange: "₹2,000 - ₹50,000",
        difficulty: "Hard",
        category: "Textiles",
      },
      {
        id: "3",
        name: "Blue Pottery",
        origin: "Jaipur, Rajasthan",
        description: "Distinctive ceramic craft characterized by its blue and white patterns",
        history:
          "Blue pottery was introduced to Jaipur in the 17th century by Mughal artisans. The craft is unique as it doesn't use clay but instead uses a mixture of quartz, raw glaze, and multani mitti. The distinctive blue color comes from cobalt oxide.",
        image: "/jaipur-pink-city-hawa-mahal-palace.jpg",
        materials: ["Quartz", "Raw glaze", "Multani mitti", "Cobalt oxide"],
        priceRange: "₹200 - ₹10,000",
        difficulty: "Medium",
        category: "Pottery",
      },
      {
        id: "4",
        name: "Madhubani Painting",
        origin: "Bihar, India",
        description: "Traditional folk art characterized by geometric patterns and vibrant colors",
        history:
          "Madhubani painting originated in the Mithila region of Bihar and Nepal. This art form dates back to the 7th century and was traditionally done by women on the walls of their homes during festivals and special occasions. The paintings often depict Hindu deities and nature.",
        image: "/taj-mahal-agra.jpg",
        materials: ["Natural pigments", "Paper/Canvas", "Brushes", "Bamboo sticks"],
        priceRange: "₹1,000 - ₹25,000",
        difficulty: "Easy",
        category: "Paintings",
      },
      {
        id: "5",
        name: "Bidriware",
        origin: "Karnataka, India",
        description: "Metal handicraft using zinc and copper alloy with silver inlay work",
        history:
          "Bidriware originated in the 14th century in Bidar, Karnataka. The craft was patronized by the Bahmani Sultans and later by Tipu Sultan. The distinctive black color is achieved through a special soil treatment, and intricate silver patterns are inlaid into the metal.",
        image: "/jaipur-pink-city-palace.png",
        materials: ["Zinc", "Copper", "Silver", "Special soil"],
        priceRange: "₹2,000 - ₹50,000",
        difficulty: "Hard",
        category: "Metalwork",
      },
      {
        id: "6",
        name: "Warli Art",
        origin: "Maharashtra, India",
        description: "Tribal art form using simple geometric shapes to depict daily life",
        history:
          "Warli art is a 2500-year-old tribal art form from Maharashtra. The Warli tribe uses basic geometric shapes - circles, triangles, and lines - to depict their daily activities, festivals, and rituals. Traditionally painted on mud walls using rice paste and natural pigments.",
        image: "/goa-beach-sunset.jpg",
        materials: ["Rice paste", "Natural pigments", "Bamboo brushes", "Canvas/Paper"],
        priceRange: "₹800 - ₹15,000",
        difficulty: "Easy",
        category: "Paintings",
      },
      {
        id: "7",
        name: "Channapatna Toys",
        origin: "Karnataka, India",
        description: "Colorful wooden toys and dolls made from ivory wood",
        history:
          "Channapatna toys have a history of over 200 years. The craft was introduced by Tipu Sultan who invited Persian artisans to teach the local craftsmen. These toys are made from ivory wood and colored with natural dyes, making them safe for children.",
        image: "/jaipur-pink-city-palace.png",
        materials: ["Ivory wood", "Natural dyes", "Lacquer", "Tools"],
        priceRange: "₹100 - ₹2,000",
        difficulty: "Easy",
        category: "Woodwork",
      },
      {
        id: "8",
        name: "Kundan Jewelry",
        origin: "Rajasthan, India",
        description: "Traditional gold jewelry with precious stones set in gold foil",
        history:
          "Kundan jewelry dates back to the Mughal era and was popularized in Rajasthan. The technique involves setting precious stones in gold foil without using prongs. This creates a seamless, elegant look that was favored by royalty and nobility.",
        image: "/jaipur-pink-city-hawa-mahal-palace.jpg",
        materials: ["Gold foil", "Precious stones", "Lac", "Silver"],
        priceRange: "₹5,000 - ₹5,00,000",
        difficulty: "Hard",
        category: "Jewelry",
      },
      {
        id: "9",
        name: "Terracotta Pottery",
        origin: "West Bengal, India",
        description: "Traditional clay pottery with intricate designs and natural colors",
        history:
          "Terracotta pottery in West Bengal has been practiced for over 4000 years. The craft is particularly famous in the Bankura district where artisans create beautiful figurines, pots, and decorative items using local clay and natural pigments.",
        image: "/taj-mahal-agra.jpg",
        materials: ["Clay", "Natural pigments", "Water", "Tools"],
        priceRange: "₹50 - ₹5,000",
        difficulty: "Medium",
        category: "Pottery",
      },
      {
        id: "10",
        name: "Phulkari Embroidery",
        origin: "Punjab, India",
        description: "Traditional embroidery technique with colorful floral patterns",
        history:
          "Phulkari embroidery originated in Punjab and means 'flower work'. This traditional craft was practiced by women in rural Punjab and was an essential part of a bride's trousseau. The embroidery uses silk threads on cotton fabric to create beautiful floral patterns.",
        image: "/kerala-backwaters-houseboat.jpg",
        materials: ["Cotton fabric", "Silk threads", "Needles", "Design patterns"],
        priceRange: "₹2,000 - ₹25,000",
        difficulty: "Medium",
        category: "Textiles",
      },
      {
        id: "11",
        name: "Sandstone Carving",
        origin: "Rajasthan, India",
        description: "Intricate stone carving on sandstone with traditional motifs",
        history:
          "Sandstone carving in Rajasthan has been practiced for centuries, particularly in the regions around Jodhpur and Jaisalmer. Artisans create beautiful sculptures, architectural elements, and decorative items using traditional tools and techniques passed down through generations.",
        image: "/jaipur-pink-city-palace.png",
        materials: ["Sandstone", "Chisels", "Hammers", "Files"],
        priceRange: "₹1,000 - ₹50,000",
        difficulty: "Hard",
        category: "Stonework",
      },
      {
        id: "12",
        name: "Bamboo Craft",
        origin: "Assam, India",
        description: "Traditional bamboo weaving and crafting techniques",
        history:
          "Bamboo craft in Assam has been practiced for centuries by various tribal communities. The craft includes making baskets, furniture, musical instruments, and household items. Bamboo is considered sacred in many tribal cultures and is used in various rituals and ceremonies.",
        image: "/manali-mountains-snow.jpg",
        materials: ["Bamboo", "Natural fibers", "Tools", "Dyes"],
        priceRange: "₹200 - ₹8,000",
        difficulty: "Medium",
        category: "Woodwork",
      },
      {
        id: "13",
        name: "Dhokra Metal Casting",
        origin: "Chhattisgarh, India",
        description: "Lost-wax metal casting tradition producing tribal figurines and decor",
        history:
          "Dhokra is a 4,000-year-old method of non–ferrous metal casting using the lost-wax technique. Practiced by tribal communities across central and eastern India.",
        image: "/jaipur-pink-city-palace.png",
        materials: ["Wax", "Clay", "Brass", "Furnace"],
        priceRange: "₹1,000 - ₹25,000",
        difficulty: "Medium",
        category: "Metalwork",
      },
      {
        id: "14",
        name: "Kutch Embroidery",
        origin: "Gujarat, India",
        description: "Intricate mirror work and colorful thread embroidery from Kutch region",
        history:
          "Kutch embroidery is known for dense packing of motifs and the use of mirrors (abhla). It flourished under local communities and royal patronage.",
        image: "/kerala-backwaters-houseboat.jpg",
        materials: ["Cotton fabric", "Silk threads", "Mirrors", "Needles"],
        priceRange: "₹800 - ₹30,000",
        difficulty: "Medium",
        category: "Textiles",
      },
      {
        id: "15",
        name: "Pattachitra Painting",
        origin: "Odisha, India",
        description: "Traditional scroll painting depicting mythological scenes with natural pigments",
        history:
          "Pattachitra originates from the Jagannath cult traditions. Artists paint on cloth treated with chalk and gum, using mineral and vegetable colors.",
        image: "/taj-mahal-agra.jpg",
        materials: ["Cloth", "Chalk", "Gum", "Natural pigments"],
        priceRange: "₹1,500 - ₹40,000",
        difficulty: "Hard",
        category: "Paintings",
      },
      {
        id: "16",
        name: "Banarasi Silk Weaving",
        origin: "Varanasi, Uttar Pradesh",
        description: "Luxurious silk sarees woven with intricate zari patterns",
        history:
          "Banarasi weaving has deep roots in the Mughal era and is renowned for rich motifs and gold/silver brocade work called zari.",
        image: "/jaipur-pink-city-palace.png",
        materials: ["Silk yarn", "Zari", "Loom", "Design punch cards"],
        priceRange: "₹5,000 - ₹2,00,000",
        difficulty: "Hard",
        category: "Textiles",
      },
      {
        id: "17",
        name: "Meenakari Enamel",
        origin: "Jaipur, Rajasthan",
        description: "Colorful enamel work on jewelry and metal artifacts",
        history:
          "Introduced by Persian artisans and patronized by the Mughals, Jaipur became a major center for fine meenakari on gold and silver.",
        image: "/jaipur-pink-city-hawa-mahal-palace.jpg",
        materials: ["Gold/Silver base", "Enamel powders", "Kiln", "Tools"],
        priceRange: "₹2,000 - ₹1,50,000",
        difficulty: "Hard",
        category: "Jewelry",
      },
      {
        id: "18",
        name: "Papier-mâché Craft",
        origin: "Kashmir, India",
        description: "Decorative boxes and artifacts made from paper pulp and hand painting",
        history:
          "Introduced in the 14th century, Kashmiri papier-mâché features intricate naqashi painting and lacquer finishing.",
        image: "/goa-beach-sunset.jpg",
        materials: ["Paper pulp", "Adhesives", "Natural colors", "Lacquer"],
        priceRange: "₹300 - ₹10,000",
        difficulty: "Medium",
        category: "Paintings",
      },
      {
        id: "19",
        name: "Cane & Bamboo Weaving",
        origin: "Tripura, India",
        description: "Functional and decorative articles woven from cane and bamboo",
        history:
          "Northeast India has a rich tradition of cane and bamboo crafts, with Tripura known for fine weaving and sustainable designs.",
        image: "/manali-mountains-snow.jpg",
        materials: ["Cane", "Bamboo", "Knives", "Dyes"],
        priceRange: "₹150 - ₹6,000",
        difficulty: "Easy",
        category: "Woodwork",
      },
      {
        id: "20",
        name: "Chikankari Embroidery",
        origin: "Lucknow, Uttar Pradesh",
        description: "Delicate white-on-white embroidery on fine muslin and cotton",
        history:
          "Chikankari flourished under Nawabi patronage in Lucknow and is known for its refined stitches and airy elegance.",
        image: "/kerala-backwaters-houseboat.jpg",
        materials: ["Muslin/Cotton", "White thread", "Needles", "Frames"],
        priceRange: "₹700 - ₹25,000",
        difficulty: "Medium",
        category: "Textiles",
      },
    ]

    setHandicrafts(mockHandicrafts)
    setFilteredHandicrafts(mockHandicrafts)
  }, [])

  useEffect(() => {
    let filtered = handicrafts

    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => item.category === selectedCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.origin.toLowerCase().includes(q),
      )
    }

    setFilteredHandicrafts(filtered)
  }, [searchQuery, selectedCategory, handicrafts])

  const categories = ["all", "Textiles", "Pottery", "Paintings", "Metalwork", "Woodwork", "Jewelry", "Stonework"]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Hard":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const openWikipedia = (craftName) => {
    const wikipediaUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(craftName.replace(/\s+/g, "_"))}`
    window.open(wikipediaUrl, "_blank")
  }

  return (
    <div className="min-h-screen bg-background">

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <BackButton />
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Indian Handicrafts</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the rich heritage of Indian handicrafts, their history, and traditional techniques passed down
            through generations
          </p>
        </div>

        {/* Search and Filter */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Search handicrafts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category === "all" ? "All Categories" : category}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHandicrafts.map((craft) => (
            <Card key={craft.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative overflow-hidden">
                <PexelsImage
                  query={`${craft.name} ${craft.origin}`}
                  alt={craft.name}
                  width={800}
                  height={192}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  perPage={1}
                />
                <div className="absolute top-4 right-4">
                  <Badge className={getDifficultyColor(craft.difficulty)}>{craft.difficulty}</Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">{craft.origin}</span>
                </div>

                <h3 className="text-xl font-semibold mb-2">{craft.name}</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{craft.description}</p>

                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-sm mb-1">Materials:</h4>
                    <div className="flex flex-wrap gap-1">
                      {craft.materials.slice(0, 3).map((material, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {material}
                        </Badge>
                      ))}
                      {craft.materials.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{craft.materials.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary">{craft.priceRange}</span>
                    <Badge variant="secondary">{craft.category}</Badge>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <Button onClick={() => openWikipedia(craft.name)} variant="outline" size="sm" className="w-full">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Learn More on Wikipedia
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredHandicrafts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No handicrafts found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search or filter criteria</p>
            <Button
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("all")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Info Card */}
        <Card className="mt-8 bg-accent/5 border-accent/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <ExternalLink className="h-6 w-6 text-accent mt-1" />
              <div>
                <h3 className="font-semibold mb-2">Powered by Wikipedia</h3>
                <p className="text-sm text-muted-foreground">
                  Our handicraft information is sourced from Wikipedia to provide you with accurate historical and
                  cultural context. Click &quot;Learn More on Wikipedia&quot; to explore detailed articles about each craft.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

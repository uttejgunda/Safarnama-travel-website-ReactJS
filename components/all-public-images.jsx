import Image from "next/image";

const images = [
  "agra-petha-sweet-ash-gourd.jpg",
  "alleppey-backwaters-houseboat-kerala.jpg",
  "appam-stew-kerala-breakfast.jpg",
  "beautiful-travel-destination-mountains-and-lake.jpg",
  "bebinca-goan-dessert-layered.jpg",
  "dal-baati-churma-rajasthani-food.jpg",
  "gatte-ki-sabzi-rajasthani-curry.jpg",
  "goa-beach-sunset-palm-trees-baga-calangute.jpg",
  "goa-beach-sunset.jpg",
  "goan-fish-curry-rice-coconut.jpg",
  "jaipur-pink-city-hawa-mahal-palace.jpg",
  "jaipur-pink-city-palace.png",
  "karimeen-fish-curry-kerala-coconut.jpg",
  "kerala-backwaters-houseboat-alleppey-coconut-palms.jpg",
  "kerala-backwaters-houseboat.jpg",
  "laal-maas-spicy-mutton-curry.jpg",
  "luxury-hotel-exterior.png",
  "luxury-resort.png",
  "manali-mountains-snow.jpg",
  "munnar-tea-plantations-hills-mist-kerala.jpg",
  "placeholder-logo.svg",
  "puttu-kadala-kerala-breakfast.jpg",
  "taj-mahal-agra-sunrise-marble-monument.jpg",
  "taj-mahal-agra.jpg",
  "udaipur-city-palace-lake-pichola-sunset.jpg",
  "udaipur-lake-palace.jpg",
];

export default function AllPublicImages() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
      {images.map((img) => (
        <div key={img} style={{ width: 300, marginBottom: 24 }}>
          <Image
            src={`/${img}`}
            alt={img}
            width={300}
            height={200}
            style={{ objectFit: "cover", borderRadius: 8 }}
          />
          <div style={{ textAlign: "center", marginTop: 8 }}>{img}</div>
        </div>
      ))}
    </div>
  );
}

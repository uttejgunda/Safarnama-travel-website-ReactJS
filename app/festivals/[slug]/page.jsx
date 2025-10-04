import React from "react"
import dynamic from "next/dynamic"
import { festivals } from "@/lib/festivals"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { I18nText } from "@/components/i18n-text"

export async function generateStaticParams() {
  return festivals.map((f) => ({ slug: f.slug }))
}

export function generateMetadata({ params }) {
  const fest = festivals.find((f) => f.slug === params.slug)
  if (!fest) return { title: "Festival | Safarnama" }
  return {
    title: `${fest.name} | Safarnama`,
    description: fest.description,
  }
}

export default function FestivalDetailPage({ params }) {
  const PexelsImage = dynamic(() => import("@/components/pexels-image"), { ssr: false })
  const fest = festivals.find((f) => f.slug === params.slug)
  if (!fest) return notFound()

  const history = fest.history || `The origins of ${fest.name} trace back centuries and vary by region. Communities celebrate ${fest.name} with devotion, social gatherings, and local customs.`
  const traditions = fest.traditions || [
    `Regional rituals and prayers associated with ${fest.name}.`,
    `Community gatherings, music, and dance reflective of ${fest.region}.`,
    `Decorations and festive attire specific to local customs.`,
  ]
  const foods = fest.foods || [
    `Traditional sweets and savory dishes prepared during ${fest.name}.`,
    `Regional specialties from ${fest.region}.`,
    `Home-cooked delicacies shared with family and friends.`,
  ]

  // New content: where and how it's celebrated
  const whereCelebrated = fest.where || `${fest.name} is prominently celebrated in ${fest.region}. Major celebrations often feature city-wide events, community gatherings, and regional processions.`
  const howCelebrated = fest.how || [
    `Preparations begin days in advance with decorations, shopping, and planning.`,
    `On the main day, families and communities gather for prayers and rituals.`,
    `Cultural programs, dance, music, and processions bring the celebration to life.`,
    `Special foods and sweets are prepared and shared among neighbors and friends.`,
  ]

  // Use the same CSV-provided Unsplash Random Photo API for gallery as well,
  // calling it multiple times yields different random images for the same query
  const galleryItems = new Array(5).fill(null)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <PexelsImage
            query={`${fest.name} festival celebration`}
            alt={fest.name}
            width={1200}
            height={675}
            className="w-full h-auto rounded-lg object-cover"
            priority
            perPage={1}
          />
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="secondary">{fest.region}</Badge>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{fest.name}</h1>
          <p className="text-muted-foreground mt-3">{fest.description}</p>
        </div>
      </div>

      <Separator className="my-8" />

      {/* Overview Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section>
            <I18nText ns="festivals" k="overview_history" as="h2" className="text-2xl font-semibold" />
            <p className="text-muted-foreground mt-2 leading-relaxed">{history}</p>
          </section>

          <section>
            <I18nText ns="festivals" k="traditions_customs" as="h2" className="text-2xl font-semibold" />
            <ul className="list-disc pl-5 mt-2 space-y-2 text-muted-foreground">
              {traditions.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>
          </section>

          <section>
            <I18nText ns="festivals" k="foods_delicacies" as="h2" className="text-2xl font-semibold" />
            <ul className="list-disc pl-5 mt-2 space-y-2 text-muted-foreground">
              {foods.map((f, idx) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>
          </section>

          <section>
            <I18nText ns="festivals" k="where_celebrated" as="h2" className="text-2xl font-semibold" />
            <p className="text-muted-foreground mt-2 leading-relaxed">{whereCelebrated}</p>
          </section>

          <section>
            <I18nText ns="festivals" k="how_celebrated" as="h2" className="text-2xl font-semibold" />
            <ul className="list-disc pl-5 mt-2 space-y-2 text-muted-foreground">
              {howCelebrated.map((h, idx) => (
                <li key={idx}>{h}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* Gallery */}
        <aside className="space-y-3">
          <I18nText ns="festivals" k="photo_gallery" as="h3" className="text-xl font-semibold mb-2" />
          <div className="grid grid-cols-2 gap-3">
            {galleryItems.map((_, idx) => (
              <PexelsImage
                key={idx}
                query={`${fest.name} festival celebration`}
                alt={`${fest.name} image ${idx + 1}`}
                width={600}
                height={400}
                className="w-full h-32 md:h-36 lg:h-32 object-cover rounded"
                perPage={6}
                selectIndex={idx}
              />
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}

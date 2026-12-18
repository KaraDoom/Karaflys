// Destination photography slots.
//
// Put licensed photos in /public/images and set `src` below (e.g.
// "/images/hero-coast.jpg"). Until a photo is set, the site shows a styled
// teal-and-gold panel instead, so nothing breaks and no unlicensed images
// are ever used. Recommended size: at least 2400px wide for hero images,
// 1600px for others, JPG or WebP.

export type ImageSlot = { src: string | null; alt: string; label: string };

export const images = {
  homeHero: { src: null, alt: "Calm turquoise water along a quiet coastline at golden hour", label: "Coastline at golden hour" },
  cruisesHero: { src: null, alt: "Cruise ship sailing on open blue water", label: "At sea" },
  flightsHero: { src: null, alt: "View over an aircraft wing above the clouds", label: "Above the clouds" },
  packagesHero: { src: null, alt: "Overwater villas above a clear lagoon", label: "Island escape" },
  aboutHero: { src: null, alt: "Traveler looking out over a historic old town at dusk", label: "Old town at dusk" },
  destCaribbean: { src: null, alt: "White sand beach and turquoise water in the Caribbean", label: "Caribbean" },
  destMediterranean: { src: null, alt: "Whitewashed village above the Mediterranean Sea", label: "Mediterranean" },
  destAlaska: { src: null, alt: "Glacier and mountains along the Alaska coastline", label: "Alaska" },
  destEurope: { src: null, alt: "Historic European city skyline along a river", label: "Europe" },
  destAsia: { src: null, alt: "Temple and city skyline in Asia at dusk", label: "Asia" },
  destMexico: { src: null, alt: "Beach resort coastline in Mexico", label: "Mexico & Central America" },
} satisfies Record<string, ImageSlot>;

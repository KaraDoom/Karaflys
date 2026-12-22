// Site photography. Every slot must have a real photo.
//
// Photos are served from Unsplash (free for commercial use, no attribution
// required: https://unsplash.com/license) and resized through next/image.
// To use your own photo, put it in /public/images and set
// src: "/images/your-photo.jpg". Sources are listed in public/images/README.md.
//
// Don't use photos showing a cruise line, airline or hotel name or logo.

export type ImageSlot = {
  src: string;
  alt: string;
  label: string;
  /** CSS object-position, for photos whose subject isn't centered. */
  position?: string;
};

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=2400&q=80&fm=jpg&fit=max`;

export const images = {
  homeHero: { src: unsplash("1507525428034-b723cf961d3e"), alt: "Gentle waves on a sandy beach at sunrise", label: "Coastline at sunrise" },
  cruisesHero: { src: unsplash("1688269910608-e3c65eb4ac3a"), alt: "View along the side of a cruise ship sailing on open blue water", label: "At sea", position: "50% 42%" },
  flightsHero: { src: unsplash("1436491865332-7a61a109cc05"), alt: "View over an aircraft wing above the clouds at sunset", label: "Above the clouds" },
  packagesHero: { src: unsplash("1514282401047-d79a71a590e8"), alt: "Overwater villas above a clear turquoise lagoon", label: "Island escape", position: "50% 60%" },
  aboutHero: { src: unsplash("1467269204594-9661b134dd2b"), alt: "Cobbled street of half-timbered houses in a historic European town at dusk", label: "Old town at dusk" },
  contactHero: { src: unsplash("1533105079780-92b9be482077"), alt: "Whitewashed steps leading down toward a deep blue sea", label: "Steps to the sea", position: "50% 55%" },
  changesHero: { src: unsplash("1488085061387-422e29b40080"), alt: "Sunset over an aircraft wing seen through the cabin window", label: "Window seat at sunset" },
  sameDayHero: { src: unsplash("1530521954074-e64f6810b32d"), alt: "Traveler with a suitcase in an airport lounge watching a plane take off", label: "At the gate" },
  cancelHero: { src: unsplash("1517479149777-5f3b1511d5ad"), alt: "Aircraft wing above pink clouds at dawn", label: "Above the clouds at dawn" },
  nameHero: { src: unsplash("1569154941061-e231b4725ef1"), alt: "White passenger jet on the taxiway in front of an airport terminal", label: "Ready to depart", position: "50% 55%" },
  destCaribbean: { src: unsplash("1761254462089-2a5bf6730f04"), alt: "Swimmers in clear turquoise water off a Caribbean resort beach", label: "Caribbean", position: "30% 80%" },
  destMediterranean: { src: unsplash("1570077188670-e3a8d69ac5ff"), alt: "Whitewashed hillside village above the Mediterranean at dusk", label: "Mediterranean" },
  destAlaska: { src: unsplash("1605978208410-c3deb0fab40d"), alt: "Sightseeing boat in front of a blue glacier below snowy mountains", label: "Alaska", position: "50% 85%" },
  destEurope: { src: unsplash("1502602898657-3e91760cbb34"), alt: "Eiffel Tower beside the River Seine in Paris at dusk", label: "Europe" },
  destAsia: { src: unsplash("1493976040374-85c8e12f0c0e"), alt: "Pagoda above a traditional street in Kyoto, Japan, at dusk", label: "Asia" },
  destMexico: { src: unsplash("1510097467424-192d713fd8b2"), alt: "Aerial view of a long white-sand beach lined with resorts in Mexico", label: "Mexico & Central America" },
} satisfies Record<string, ImageSlot>;

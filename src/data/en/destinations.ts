// English copy for ../destinations, keyed by slug. Arrays follow the Arabic order (paragraphs,
// highlights, images). Same illustrative content: not verified travel facts or DreamWay services.
import type { Overlay } from '../../i18n/localize'
import type { Destination } from '../destinations'

const alts = (...list: string[]) => list.map((alt) => ({ alt }))

export const destinationsEn: Record<string, Overlay<Destination>> = {
  'red-sea': {
    name: 'Red Sea',
    country: 'Egypt',
    region: 'Egypt',
    tagline: 'Reefs, diving and beaches',
    shortDescription: 'A long coast of clear water and colourful reefs, from Hurghada to Sharm El Sheikh and Dahab.',
    description: [
      "The Red Sea is the name that brings together Egypt's best-known beaches: Hurghada on the western coast, and Sharm El Sheikh and Dahab in South Sinai.",
      "This page gathers every sample package on the coast in one place, whether you're after a family resort, quiet days by the sea or a boat trip.",
    ],
    highlights: [
      { title: 'Reef snorkelling', text: 'A recurring activity in the Dahab, Sharm El Sheikh and Hurghada packages.' },
      { title: 'Boat trips', text: 'A day on the water to Ras Mohammed or Giftun Island, depending on the package.' },
      { title: 'Beachfront stays', text: 'From small guesthouses to family resorts.' },
    ],
    images: alts('A diver above a colourful coral reef', 'A tour boat on turquoise water at Ras Mohammed', 'A swimmer beside a coral wall in Dahab'),
  },
  dahab: {
    name: 'Dahab',
    country: 'Egypt',
    region: 'South Sinai',
    tagline: 'Calm sea and mountains',
    shortDescription: 'A small town on the Gulf of Aqaba with a slow rhythm and the sea a few steps away.',
    description: [
      'Dahab is a place to switch off: a seafront promenade, reefs close to the shore and the Sinai mountains in the background.',
      "Days here don't need a packed schedule. Snorkel in the morning, sit by the sea at night and walk the coast if you feel like moving.",
    ],
    highlights: [
      { title: 'Reefs near the shore', text: 'Snorkelling without a long boat ride.' },
      { title: 'Ras Abu Galum', text: 'A coastal reserve, part of the sample package itinerary.' },
      { title: 'Sunset on the promenade', text: 'A quiet end to every day.' },
    ],
    images: alts("A traveller relaxing in Dahab's turquoise water in front of the mountains", 'A swimmer beside a coral wall in Dahab'),
  },
  'sharm-el-sheikh': {
    name: 'Sharm El Sheikh',
    country: 'Egypt',
    region: 'South Sinai',
    tagline: 'Resorts and Ras Mohammed',
    shortDescription: 'Clear water and colourful reefs steps from the shore, with Ras Mohammed National Park nearby.',
    description: [
      'Sharm El Sheikh is a well-balanced sea destination: beach resorts, boat trips and evenings out in Naama Bay.',
      'It suits families and friends who want to combine rest with a day or two of activities on the water.',
    ],
    highlights: [
      { title: 'Ras Mohammed National Park', text: 'A full-day boat trip with snorkelling stops.' },
      { title: 'Naama Bay', text: 'A quiet day and an evening on the bay.' },
    ],
    images: alts('A tour boat on turquoise water at Ras Mohammed', 'A diver above a colourful coral reef'),
  },
  hurghada: {
    name: 'Hurghada',
    country: 'Egypt',
    region: 'Red Sea coast',
    tagline: 'Family beaches and islands',
    shortDescription: 'Calm sandy beaches and boat trips to Giftun Island, at an easy pace for families.',
    description: [
      'Hurghada sits on the western shore of the Red Sea and suits anyone travelling with children who needs a calm beach and simple activities.',
      'The sample package here combines beach days with a sea trip to Giftun Island.',
    ],
    highlights: [
      { title: 'Giftun Island', text: 'A boat trip with easy snorkelling.' },
      { title: "Kids' activities", text: 'A family resort as part of the sample package.' },
    ],
    images: alts('A family playing on the beach in Hurghada'),
  },
  siwa: {
    name: 'Siwa',
    country: 'Egypt',
    region: 'Western Desert',
    tagline: 'Dunes and an oasis',
    shortDescription: 'Turquoise salt lakes in the middle of a sea of sand, and quiet nights far from the crowds.',
    description: [
      'Siwa is an oasis in the Western Desert that blends adventure and calm: dunes to slide down, salt lakes to float in, palm groves and old mud-brick houses.',
      'The road from Cairo is long, so the trip is planned at an easy, unhurried pace.',
    ],
    highlights: [
      { title: 'Salt lakes', text: 'Swim and float in turquoise water.' },
      { title: 'Dune safari', text: 'Sandboarding and a desert sunset.' },
      { title: 'Shali Fortress', text: 'A tour of the old town built from mud brick.' },
    ],
    images: alts('Friends sandboarding on the dunes in Siwa', 'Travellers floating in a turquoise salt lake in Siwa', 'The mud-brick ruins of Shali Fortress in Siwa at sunset'),
  },
  luxor: {
    name: 'Luxor',
    country: 'Egypt',
    region: 'Upper Egypt',
    tagline: 'Temples and the Nile Valley',
    shortDescription: 'Temples thousands of years old on both banks of the Nile, and balloons over the valley at sunrise.',
    description: [
      'Luxor lets you see history instead of reading about it: Karnak and Luxor temples on the East Bank, and the Valley of the Kings on the West Bank.',
      'In the sample packages, Luxor is the starting point for sailing south on the Nile to Aswan.',
    ],
    highlights: [
      { title: 'East Bank', text: 'Karnak Temple and Luxor Temple.' },
      { title: 'West Bank', text: 'The Valley of the Kings and the Temple of Hatshepsut.' },
      { title: 'Start of the cruise', text: 'Board the ship and sail south.' },
    ],
    images: alts('Colourful hot-air balloons over the Nile Valley and its temples', 'A traveller among the columns of Karnak Temple'),
  },
  aswan: {
    name: 'Aswan',
    country: 'Egypt',
    region: 'Upper Egypt',
    tagline: 'Nubian villages and the Nile',
    shortDescription: 'The Nile at its calmest, a felucca at sunset and colourful Nubian houses on the bank.',
    description: [
      'Aswan is the last stop on the journey south along the Nile. The pace is slower here, and sailboats drift between the islands.',
      "A visit to a Nubian village on the West Bank gives you a glimpse of the place's culture and colours.",
    ],
    highlights: [
      { title: 'Felucca on the Nile', text: 'Sailing at sunset.' },
      { title: 'Nubian village', text: 'A visit and a Nubian lunch in the sample itinerary.' },
    ],
    images: alts('A traveller walking among colourful Nubian houses on the Nile', 'White felucca boats on the Nile in Aswan'),
  },
  cairo: {
    name: 'Cairo',
    country: 'Egypt',
    region: 'Egypt',
    tagline: 'Historic Cairo',
    shortDescription: 'Old streets, minarets and markets, in a city where every quarter has its own character.',
    description: [
      'Cairo is a city to get happily lost in, among historic streets, markets and neighbourhoods that each have a story.',
      "There's no dedicated sample package for Cairo yet, but it's the starting point for most of the trips shown.",
    ],
    images: alts('A traveller on a historic Cairo street in front of a minaret'),
  },
  istanbul: {
    name: 'Istanbul',
    country: 'Türkiye',
    region: 'Türkiye',
    tagline: 'A city on two continents',
    shortDescription: 'Historic quarters and markets, and a ferry between the two shores of the Bosphorus.',
    description: [
      'Istanbul spans two continents, with the Bosphorus between them. The ferry between the shores is part of everyday life here.',
      'In the sample package, Istanbul is the first stop before a domestic flight to Cappadocia.',
    ],
    highlights: [
      { title: 'The old city', text: 'A tour of the historic quarters and the Grand Bazaar.' },
      { title: 'The Bosphorus', text: 'A ferry between the shores and a neighbourhood on the Asian side.' },
    ],
    images: alts('A traveller on a Bosphorus ferry'),
  },
  cappadocia: {
    name: 'Cappadocia',
    country: 'Türkiye',
    region: 'Central Anatolia',
    tagline: 'Rock valleys and balloons',
    shortDescription: 'Balloons at sunrise over otherworldly rock valleys, and hotels carved into stone.',
    description: [
      'Cappadocia is known for its valleys, strange rock formations and cities carved into the rock.',
      "Staying in a cave hotel is part of the experience; the balloon ride is optional and isn't included in the sample package.",
    ],
    highlights: [
      { title: 'Valley tour', text: 'An easy walk among the rock formations.' },
      { title: 'Cave hotel', text: 'A stay carved into the rock.' },
    ],
    images: alts('Colourful balloons over the valleys of Cappadocia at sunrise'),
  },
  georgia: {
    name: 'Georgia',
    country: 'Georgia',
    region: 'The Caucasus',
    tagline: 'Mountains and hiking',
    shortDescription: "Tbilisi's colourful streets, mountain roads in Kazbegi and Sighnaghi's quiet vineyards.",
    description: [
      'Georgia is for lovers of nature and walking: an old city of colourful wooden balconies, followed by the Caucasus mountains.',
      'The sample package is more active than the others, with highland hikes and guesthouse stays.',
    ],
    highlights: [
      { title: 'Old Tbilisi', text: 'A tour of the old quarters and the fortress.' },
      { title: 'Kazbegi', text: 'Mountain hiking and a country lunch.' },
      { title: 'Sighnaghi', text: 'Villages, farms and vineyards.' },
    ],
    images: alts('Two hikers on a green mountain summit in Georgia', 'Colourful wooden balconies in old Tbilisi'),
  },
  dubai: {
    name: 'Dubai',
    country: 'UAE',
    region: 'UAE',
    tagline: 'City and desert',
    shortDescription: 'Towers and abra boats on the creek, and an afternoon safari across the dunes.',
    description: [
      'Dubai has two faces: the modern city with its towers, and Old Dubai on the creek with its souks and abra boats.',
      'A short drive away lie the desert, dune safaris and dinner at a camp.',
    ],
    highlights: [
      { title: 'Dubai Creek', text: 'An abra on the creek and the old souks.' },
      { title: 'Desert safari', text: 'Dunes and dinner at a camp.' },
    ],
    images: alts('A traveller on an abra on Dubai Creek facing the towers', 'A 4x4 on the Dubai dunes'),
  },
  alula: {
    name: 'AlUla',
    country: 'Saudi Arabia',
    region: 'Saudi Arabia',
    tagline: 'Rocks and Nabataean history',
    shortDescription: 'Huge rock formations and Nabataean tombs carved into the mountains.',
    description: [
      'AlUla is a destination for history and photography lovers, among rock formations and the Nabataean sites of Hegra.',
      'The sample package is short, at a pace suited to sunset tours.',
    ],
    highlights: [
      { title: 'Hegra', text: 'A tour of the Nabataean archaeological sites.' },
      { title: 'Rocks and sunset', text: 'A tour among the rock formations.' },
    ],
    images: alts('Nabataean tombs carved into rock in AlUla'),
  },
  maldives: {
    name: 'Maldives',
    country: 'Maldives',
    region: 'Indian Ocean',
    tagline: 'Overwater villas',
    shortDescription: 'Villas over turquoise lagoons and quiet, unscheduled days.',
    description: [
      'The Maldives are islands in the Indian Ocean, where stays are usually at a resort on its own island.',
      'The sample package is designed as a honeymoon: an overwater villa, lagoon snorkelling and plenty of rest.',
    ],
    highlights: [
      { title: 'Overwater villa', text: 'A stay included in the sample package.' },
      { title: 'Lagoon snorkelling', text: 'Without leaving the resort.' },
    ],
    images: alts('Overwater villas in the Maldives'),
  },
  lisbon: {
    name: 'Lisbon',
    country: 'Portugal',
    region: 'Portugal',
    tagline: 'Hills, trams and old quarters',
    shortDescription: 'A city on hills, with yellow trams and old neighbourhoods.',
    description: [
      'Lisbon is a city of uphill and downhill walks, with the yellow tram rattling between the old quarters.',
      "There's no sample package for Lisbon yet; this page is shown to test the layout.",
    ],
    images: alts('A traveller crossing a street beside a yellow tram'),
  },
}

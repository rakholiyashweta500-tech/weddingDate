import type { WeddingData } from "@/types";

/**
 * Single source of truth for the whole invitation.
 * Original placeholder content — edit freely.
 */
export const wedding: WeddingData = {
  couple: {
    bride: {
      name: "Shweta",
      fullName: "Shweta Rakholiya",
      parents: "Daughter of Mrs. Bhanu Ben & Mr. Ashwin Bhai Rakholiya",
    },
    groom: {
      name: "Yash",
      fullName: "Yash Donga",
      parents: "Son of Mrs. Manisha Ben & Mr. Paresh Bhai Donga",
    },
  },

  weddingDate: "2027-02-02T18:30:00+05:30",
  dateLabel: "02 February 2027",

  godQuote:
    "With the blessings of the divine and the love of our families, we begin a new journey together.",

  hero: {
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop",
    inviteLine: "Together with their families",
    subLine: "request the pleasure of your company",
  },

  countdown: {
    script: "Save the Date",
    quote: "Every love story is beautiful, but ours is our favourite.",
  },

  story: {
    label: "Our Story",
    heading: "Forever Us",
    cards: [
      {
        image:
          "https://images.unsplash.com/photo-1529636798458-92182e662485?q=80&w=1000&auto=format&fit=crop",
        caption: "Where it all began",
        date: "2019",
      },
      {
        image:
          "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1000&auto=format&fit=crop",
        caption: "Falling, slowly",
        date: "2021",
      },
      {
        image:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1000&auto=format&fit=crop",
        caption: "The proposal",
        date: "2024",
      },
      {
        image:
          "https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=1000&auto=format&fit=crop",
        caption: "Forever begins",
        date: "2026",
      },
    ],
  },

  events: [
    {
      name: "Mehendi",
      tagline: "A vibrant burst of colour, games and laughter!",
      date: "10 Dec 2026",
      day: "Thursday",
      time: "4:00 PM onwards",
      venue: "The Courtyard Lawns",
      image:
        "https://images.unsplash.com/photo-1595535873420-a599195b3f4a?q=80&w=1000&auto=format&fit=crop",
      dressCode: {
        note: "Bright florals & fresh greens",
        colors: ["#e8ce73", "#a7c957", "#f7dcda"],
      },
      directionsUrl: "https://maps.google.com/?q=The+Courtyard+Lawns",
    },
    {
      name: "Sangeet",
      tagline: "An evening of music, dance and endless celebration.",
      date: "11 Dec 2026",
      day: "Friday",
      time: "7:00 PM onwards",
      venue: "Crystal Ballroom",
      image:
        "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1000&auto=format&fit=crop",
      dressCode: {
        note: "Indian festive glamour",
        colors: ["#8a4f4c", "#d4af37", "#2c2a29"],
      },
      directionsUrl: "https://maps.google.com/?q=Crystal+Ballroom",
    },
    {
      name: "The Wedding",
      tagline: "The sacred vows to begin our forever.",
      date: "12 Dec 2026",
      day: "Saturday",
      time: "6:30 PM onwards",
      venue: "The Grand Mandap",
      image:
        "https://images.unsplash.com/photo-1610047505919-3f651d5b2f7d?q=80&w=1000&auto=format&fit=crop",
      dressCode: {
        note: "Traditional elegance",
        colors: ["#e2b4b1", "#f7efc8", "#ba7a76"],
      },
      directionsUrl: "https://maps.google.com/?q=The+Grand+Mandap",
    },
    {
      name: "Reception",
      tagline: "Let your hair down and party till the stars fade.",
      date: "13 Dec 2026",
      day: "Sunday",
      time: "8:00 PM onwards",
      venue: "The Terrace Gardens",
      image:
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1000&auto=format&fit=crop",
      dressCode: {
        note: "Cocktail chic",
        colors: ["#2c2a29", "#d4af37", "#8a4f4c"],
      },
      directionsUrl: "https://maps.google.com/?q=The+Terrace+Gardens",
    },
  ],

  memories: {
    label: "Memories together",
    heading: "Moments We Cherish",
    photos: [
      {
        image:
          "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1000&auto=format&fit=crop",
        caption: "Sunsets & us",
      },
      {
        image:
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1000&auto=format&fit=crop",
        caption: "Little adventures",
      },
      {
        image:
          "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=1000&auto=format&fit=crop",
        caption: "Two rings, one promise",
      },
      {
        image:
          "https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=1000&auto=format&fit=crop",
        caption: "Dressed in dreams",
      },
    ],
  },

  venue: {
    name: "Accord Wildlife Resort",
    address: "Pench National Park Road, Madhya Pradesh 480881",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1200&auto=format&fit=crop",
    mapEmbed: "https://www.google.com/maps?q=Pench+National+Park&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Pench+National+Park",
  },

  rsvp: {
    guestOptions: ["Just me", "2 guests", "3 guests", "4 guests", "5+ guests"],
  },

  footer: {
    message:
      "Your presence and blessings would make our celebration complete. We can't wait to make memories with you.",
    regards: "Warm regards,",
    signature: "Shweta & Yash",
  },

  contact: {
    whatsapp: "https://wa.me/919879808096",
    whatsappLabel: "RSVP on WhatsApp",
  },

  music: {
    // Drop your own (licensed) Bollywood wedding track here, e.g. in
    // /public/music/wedding-song.mp3, or use a direct https URL.
    // Leave as "" to fall back to the built-in ambient tones.
    src: "/music/wedding-song.mp3",
    title: "Our Wedding Song",
    volume: 0.55,
  },
};

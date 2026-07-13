export interface Person {
  name: string;
  fullName: string;
  parents: string;
}

export interface StoryCard {
  image: string;
  caption: string;
  date: string;
}

export interface DressCode {
  note: string;
  colors: string[];
}

export interface WeddingEvent {
  name: string;
  tagline: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  image: string;
  dressCode: DressCode;
  directionsUrl: string;
}

export interface MemoryPhoto {
  image: string;
  caption: string;
}

export interface WeddingData {
  couple: {
    bride: Person;
    groom: Person;
  };
  /** ISO 8601 — powers the countdown */
  weddingDate: string;
  /** Optional display label; auto-derived from weddingDate when omitted. */
  dateLabel?: string;
  godQuote: string;
  hero: {
    image: string;
    inviteLine: string;
    subLine: string;
  };
  countdown: {
    script: string;
    quote: string;
  };
  story: {
    heading: string;
    label: string;
    cards: StoryCard[];
  };
  events: WeddingEvent[];
  memories: {
    heading: string;
    label: string;
    photos: MemoryPhoto[];
  };
  venue: {
    name: string;
    address: string;
    image: string;
    mapEmbed: string;
    directionsUrl: string;
  };
  rsvp: {
    guestOptions: string[];
  };
  footer: {
    message: string;
    regards: string;
    signature: string;
  };
  contact: {
    whatsapp: string;
    whatsappLabel: string;
  };
  music: {
    /** Path/URL to a background track (e.g. "/music/wedding-song.mp3"). Empty string disables audio. */
    src: string;
    title: string;
    /** 0..1 */
    volume: number;
  };
}

export interface RSVPFormValues {
  name: string;
  phone: string;
  attending: "yes" | "no";
  guests: string;
  message: string;
}

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

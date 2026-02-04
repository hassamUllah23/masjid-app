import { MosqueFacility, CitiesEnum, SectsEnum } from './enums.utils';

export interface Location {
  lat: number;
  lng: number;
}

export interface PrayerTimes {
  fajr: number;    // timestamp in milliseconds
  zuhr: number;    // timestamp in milliseconds
  asr: number;     // timestamp in milliseconds
  maghrib: number; // timestamp in milliseconds
  isha: number;    // timestamp in milliseconds
  jummah: number;  // timestamp in milliseconds
}

export interface MosqueImage {
  id: string;
  url: string;
  isCover: boolean;
}

export interface Mosque {
  id: string;
  name: string;
  address: string;
  city: CitiesEnum;
  distance: string;
  sect: SectsEnum;
  capacity: number;
  prayerTimes: PrayerTimes;
  facilities: MosqueFacility[];
  location: Location;
  upvotes: number;
  downvotes: number;
  images: MosqueImage[];
}
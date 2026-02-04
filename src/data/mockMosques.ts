import { Mosque } from '../types/types.utils';
import { MosqueFacility } from '../types/enums.utils';
import { faker } from '@faker-js/faker';

const cities = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala'];
const sects = ['Sunni', 'Shia', 'Other'];
const facilities = Object.values(MosqueFacility);
const mosqueNames = [
  'Central Mosque', 'Grand Mosque', 'Jamia Mosque', 'Islamic Center', 'Community Mosque',
  'Al-Noor Mosque', 'Al-Rahma Mosque', 'Al-Huda Mosque', 'Al-Falah Mosque', 'Al-Badr Mosque',
  'Madina Mosque', 'Makkah Mosque', 'Al-Quba Mosque', 'Al-Aqsa Mosque', 'Al-Faisal Mosque',
  'Al-Tawheed Mosque', 'Al-Salam Mosque', 'Al-Hidaya Mosque', 'Al-Baraka Mosque', 'Al-Ihsan Mosque'
];

const getRandomTime = () => {
  const hours = Math.floor(Math.random() * 12) + 1;
  const minutes = Math.floor(Math.random() * 60);
  const ampm = Math.random() > 0.5 ? 'AM' : 'PM';
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${ampm}`;
};

const getRandomFacilities = () => {
  const numFacilities = Math.floor(Math.random() * 8) + 3; // 3-10 facilities
  const shuffled = [...facilities].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, numFacilities);
};

const getRandomMosqueImages = () => {
  // Generate 3-8 random mosque images
  const numImages = Math.floor(Math.random() * 6) + 3;
  return Array.from({ length: numImages }, (_, i) => ({
    id: faker.string.uuid(),
    url: faker.image.urlLoremFlickr({ category: 'mosque', width: 800, height: 600 }),
    isCover: i === 0 // First image is cover
  }));
};

export const mockMosques: Mosque[] = Array.from({ length: 50 }, (_, i) => {
  const city = cities[Math.floor(Math.random() * cities.length)];
  const lat = 24.8607 + (Math.random() - 0.5) * 0.1;
  const lng = 67.0011 + (Math.random() - 0.5) * 0.1;
  const distance = (Math.random() * 5).toFixed(1);
  const capacity = Math.floor(Math.random() * 900) + 100;
  const upvotes = Math.floor(Math.random() * 50);
  const downvotes = Math.floor(Math.random() * 10);

  return {
    id: (i + 1).toString(),
    name: `${mosqueNames[Math.floor(Math.random() * mosqueNames.length)]} ${i + 1}`,
    address: `${Math.floor(Math.random() * 200) + 1} Main Street, ${city}`,
    city,
    distance: `${distance}km`,
    sect: sects[Math.floor(Math.random() * sects.length)],
    capacity,
    nextPrayer: 'Asar',
    nextPrayerTime: getRandomTime(),
    prayerTimes: {
      fajr: getRandomTime(),
      zuhr: getRandomTime(),
      asr: getRandomTime(),
      maghrib: getRandomTime(),
      isha: getRandomTime(),
      jummah: getRandomTime()
    },
    facilities: getRandomFacilities(),
    location: { lat, lng },
    upvotes,
    downvotes,
    images: getRandomMosqueImages()
  };
});
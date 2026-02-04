import { PrayerTimes } from '../types/types.utils';

interface NextPrayer {
  name: string;
  time: string;
  remainingTime: string;
}

const convertTo24Hour = (time12h: string): number => {
  const [time, modifier] = time12h.split(' ');
  let [hours, minutes] = time.split(':');

  if (hours === '12') {
    hours = '00';
  }

  if (modifier === 'PM') {
    hours = (parseInt(hours, 10) + 12).toString();
  }

  return parseInt(hours) * 60 + parseInt(minutes);
};

const getTimeInMinutes = (time: string): number => {
  // Convert "HH:MM AM/PM" to minutes since midnight
  return convertTo24Hour(time);
};

const formatRemainingTime = (remainingMinutes: number): string => {
  if (remainingMinutes < 0) {
    remainingMinutes += 24 * 60; // Add 24 hours if time is negative
  }
  
  const hours = Math.floor(remainingMinutes / 60);
  const minutes = remainingMinutes % 60;
  
  if (hours === 0) {
    return `${minutes}m`;
  }
  return `${hours}h ${minutes}m`;
};

export const getNextPrayer = (prayerTimes: PrayerTimes): NextPrayer => {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  // Convert all prayer times to minutes and pair with prayer names
  const prayerSchedule = [
    { name: 'Fajr', time: prayerTimes.fajr },
    { name: 'Zuhr', time: prayerTimes.zuhr },
    { name: 'Asr', time: prayerTimes.asr },
    { name: 'Maghrib', time: prayerTimes.maghrib },
    { name: 'Isha', time: prayerTimes.isha }
  ].map(prayer => ({
    ...prayer,
    minutesSinceMidnight: getTimeInMinutes(prayer.time)
  }));

  // Sort prayers by time
  prayerSchedule.sort((a, b) => a.minutesSinceMidnight - b.minutesSinceMidnight);

  // Find the next prayer
  let nextPrayer = prayerSchedule.find(prayer => 
    prayer.minutesSinceMidnight > currentMinutes
  );

  // If no prayer is found, it means the next prayer is Fajr of the next day
  if (!nextPrayer) {
    nextPrayer = prayerSchedule[0];
  }

  // Calculate remaining time
  let remainingMinutes = nextPrayer.minutesSinceMidnight - currentMinutes;
  if (remainingMinutes < 0) {
    remainingMinutes += 24 * 60; // Add 24 hours if it's for next day
  }

  return {
    name: nextPrayer.name,
    time: nextPrayer.time,
    remainingTime: formatRemainingTime(remainingMinutes)
  };
};

// Helper function to check if current time is within Jummah time
export const isJummahTime = (jummahTime: string): boolean => {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const jummahMinutes = getTimeInMinutes(jummahTime);
  
  // Consider Jummah time to be active 30 minutes before and after the specified time
  return Math.abs(currentMinutes - jummahMinutes) <= 30 && now.getDay() === 5; // Friday
};
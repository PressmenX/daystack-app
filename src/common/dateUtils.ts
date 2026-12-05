import { DAYS_ID, MONTHS_ID } from '../constants/appConstants';

export function formatIndonesianDate(date: Date = new Date()): string {
  const dayName = DAYS_ID[date.getDay()].slice(0,3);
  const dayNumber = date.getDate();
  const monthName = MONTHS_ID[date.getMonth()];
  return `${dayName}, ${dayNumber} ${monthName}`;
}

import { BUSINESS_INFO } from '../data/signageData';

export interface ISTShopStatus {
  isOpen: boolean;
  istTimeFormatted: string;
  statusLabel: string;
  scheduleDetail: string;
}

export function getISTShopStatus(now: Date = new Date()): ISTShopStatus {
  const partsFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = partsFormatter.formatToParts(now);
  const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const normalizedHour = hourPart === 24 ? 0 : hourPart;
  const totalMinutes = normalizedHour * 60 + minutePart;

  const openMinutes = BUSINESS_INFO.openHourIST * 60;
  const closeMinutes = BUSINESS_INFO.closeHourIST * 60;
  const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;

  const displayFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const istTimeFormatted = displayFormatter.format(now).toUpperCase();

  return {
    isOpen,
    istTimeFormatted,
    statusLabel: isOpen ? 'Open Now' : 'Closed',
    scheduleDetail: isOpen
      ? 'Open daily · Closes at 9:00 PM IST'
      : 'Closed now · Opens daily at 9:00 AM IST',
  };
}

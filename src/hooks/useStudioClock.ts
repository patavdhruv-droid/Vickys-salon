import { useEffect, useState } from 'react';

export interface StudioStatus {
  isOpen: boolean;
  label: string;
  countdown: string;
  detail: string;
  istTime: string;
  weekdayShort: string;
}

function formatRemaining(mins: number): string {
  if (mins <= 0) return 'closing shortly';
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  if (hrs === 0) return `${rem}m`;
  if (rem === 0) return `${hrs}h`;
  return `${hrs}h ${rem}m`;
}

function computeStudioStatus(now: Date): StudioStatus {
  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Tue';
  const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const hour = hourRaw === 24 ? 0 : hourRaw;
  const totalMinutes = hour * 60 + minute;

  const displayTime = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const openMinutes = 9 * 60 + 30; // 9:30 AM
  const closeMinutes = 22 * 60; // 10:00 PM

  if (weekday === 'Mon') {
    const minsUntilTueOpen = 24 * 60 - totalMinutes + openMinutes;
    return {
      isOpen: false,
      label: 'Closed Mon • Opens Tue 9:30 AM',
      countdown: `Opens in ${formatRemaining(minsUntilTueOpen)}`,
      detail: 'Ask for Vicky Bhai',
      istTime: displayTime,
      weekdayShort: weekday,
    };
  }

  if (totalMinutes >= openMinutes && totalMinutes < closeMinutes) {
    const remaining = closeMinutes - totalMinutes;
    return {
      isOpen: true,
      label: 'Open Now • Until 10:00 PM',
      countdown: `Closes in ${formatRemaining(remaining)}`,
      detail: 'Ask for Vicky Bhai',
      istTime: displayTime,
      weekdayShort: weekday,
    };
  }

  if (totalMinutes < openMinutes) {
    const minsUntilOpen = openMinutes - totalMinutes;
    return {
      isOpen: false,
      label: 'Opens Today • 9:30 AM',
      countdown: `Opens in ${formatRemaining(minsUntilOpen)}`,
      detail: 'Pre-book on WhatsApp',
      istTime: displayTime,
      weekdayShort: weekday,
    };
  }

  const nextDayLabel = weekday === 'Sun' ? 'Tue' : 'Tomorrow';
  const extraDay = weekday === 'Sun' ? 24 * 60 : 0;
  const minsUntilNextOpen = 24 * 60 - totalMinutes + extraDay + openMinutes;
  return {
    isOpen: false,
    label: `Closed Now • Opens ${nextDayLabel} 9:30 AM`,
    countdown: `Opens in ${formatRemaining(minsUntilNextOpen)}`,
    detail: 'Pre-book on WhatsApp',
    istTime: displayTime,
    weekdayShort: weekday,
  };
}

export function useStudioClock(): StudioStatus {
  const [status, setStatus] = useState<StudioStatus>(() => computeStudioStatus(new Date()));

  useEffect(() => {
    const tick = () => setStatus(computeStudioStatus(new Date()));
    const interval = window.setInterval(tick, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return status;
}

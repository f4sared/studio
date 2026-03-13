export const STORAGE_KEY = 'vibramonitor_collected_data';

export type CollectedEntry = {
  timestamp: string;
  vibrationData: number[];
};

export function saveCollectedData(data: number[]) {
  if (typeof window === 'undefined') return;
  const entry: CollectedEntry = {
    timestamp: new Date().toISOString(),
    vibrationData: data,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
}

export function getStoredData(): CollectedEntry | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
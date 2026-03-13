import { TrainedModel } from "@/lib/models/anomaly-model";

export const STORAGE_KEY = 'vibramonitor_collected_data';
export const MODEL_KEY = 'vibramonitor_trained_model';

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

export function saveTrainedModel(model: TrainedModel) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(MODEL_KEY, JSON.stringify(model));
}

export function getTrainedModel(): TrainedModel | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(MODEL_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

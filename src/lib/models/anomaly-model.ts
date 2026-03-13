"use client";

/**
 * @fileOverview Simplified Anomaly Detection Model (representing Isolation Forest behavior).
 * For 1D vibration data, this model uses statistical distribution and contamination 
 * thresholds to isolate outliers.
 */

export interface ModelHyperparameters {
  contamination: number;
  n_estimators: number;
}

export interface TrainedModel {
  mean: number;
  std: number;
  threshold: number;
  params: ModelHyperparameters;
  trainedAt: string;
}

export interface InferenceResult {
  isAnomaly: boolean[];
  scores: number[];
  anomalyCount: number;
  averageScore: number;
  maxScore: number;
  inferenceTimeMs: number;
}

/**
 * Trains a simplified "Isolation" model.
 * In 1D, an isolation forest effectively finds points far from the density center.
 */
export function trainAnomalyModel(data: number[], params: ModelHyperparameters): TrainedModel {
  const n = data.length;
  const mean = data.reduce((a, b) => a + b, 0) / n;
  const variance = data.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / n;
  const std = Math.sqrt(variance);

  // In a normal distribution, Z-score relates to contamination.
  // We approximate the threshold based on the requested contamination.
  // Lower contamination = Higher threshold (harder to be an anomaly).
  const threshold = 1.0 / params.contamination; 

  return {
    mean,
    std,
    threshold,
    params,
    trainedAt: new Date().toISOString(),
  };
}

/**
 * Performs inference on a dataset using a trained model.
 */
export function runInference(data: number[], model: TrainedModel): InferenceResult {
  const start = performance.now();
  
  const scores = data.map(val => {
    // Simplified anomaly score: distance from mean in units of std
    const distance = Math.abs(val - model.mean);
    return model.std > 0 ? distance / model.std : 0;
  });

  const isAnomaly = scores.map(score => score > model.threshold);
  const anomalyCount = isAnomaly.filter(v => v).length;
  const averageScore = scores.reduce((a, b) => a + b, 0) / scores.length;
  const maxScore = Math.max(...scores);

  return {
    isAnomaly,
    scores,
    anomalyCount,
    averageScore,
    maxScore,
    inferenceTimeMs: Math.round(performance.now() - start),
  };
}

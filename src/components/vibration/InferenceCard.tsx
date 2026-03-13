"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Database, Play, AlertCircle, CheckCircle2, Zap, Timer, BarChart3, Loader2 } from "lucide-react";
import { TrainedModel, runInference, InferenceResult } from "@/lib/models/anomaly-model";
import { useToast } from "@/hooks/use-toast";

interface InferenceCardProps {
  model: TrainedModel | null;
  onCollectAndInfer: () => number[];
}

export function InferenceCard({ model, onCollectAndInfer }: InferenceCardProps) {
  const [results, setResults] = useState<InferenceResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleCaptureAndInfer = () => {
    if (!model) return;

    setIsProcessing(true);
    
    // Simulate real-time capture delay
    setTimeout(() => {
      const data = onCollectAndInfer();
      
      if (data.length < 50) {
        setIsProcessing(false);
        return; // Toast handled by parent
      }

      const inferenceResults = runInference(data, model);
      setResults(inferenceResults);
      setIsProcessing(false);

      toast({
        title: "Inference Complete",
        description: `Analysis performed on 50 samples in ${inferenceResults.inferenceTimeMs}ms.`,
      });
    }, 500);
  };

  return (
    <Card className={`bg-card border-border shadow-lg transition-opacity ${!model ? 'opacity-50 grayscale-[0.5]' : ''}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Zap className="h-4 w-4 text-accent" />
              Real-time Model Inference
            </CardTitle>
            <CardDescription>Automatically capture 50 samples and run the Isolation Forest model.</CardDescription>
          </div>
          <Badge variant={model ? "default" : "secondary"} className={model ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}>
            {model ? "Model Ready" : "No Model Trained"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <Button 
          onClick={handleCaptureAndInfer} 
          disabled={!model || isProcessing}
          size="lg"
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-md font-bold"
        >
          {isProcessing ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Play className="mr-2 h-4 w-4 fill-current" />
          )}
          Capture & Perform Inference
        </Button>

        {results && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="bg-muted/30 p-3 rounded-lg border border-border">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <AlertCircle className={`h-3 w-3 ${results.anomalyCount > 0 ? 'text-destructive' : 'text-green-500'}`} />
                <span className="text-[10px] font-bold uppercase">Anomalies</span>
              </div>
              <div className="text-xl font-bold font-mono">
                {results.anomalyCount}
              </div>
            </div>

            <div className="bg-muted/30 p-3 rounded-lg border border-border">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <BarChart3 className="h-3 w-3" />
                <span className="text-[10px] font-bold uppercase">Avg Score</span>
              </div>
              <div className="text-xl font-bold font-mono">
                {results.averageScore.toFixed(2)}
              </div>
            </div>

            <div className="bg-muted/30 p-3 rounded-lg border border-border">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <CheckCircle2 className="h-3 w-3 text-primary" />
                <span className="text-[10px] font-bold uppercase">Max Score</span>
              </div>
              <div className="text-xl font-bold font-mono">
                {results.maxScore.toFixed(2)}
              </div>
            </div>

            <div className="bg-muted/30 p-3 rounded-lg border border-border">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <Timer className="h-3 w-3" />
                <span className="text-[10px] font-bold uppercase">Latency</span>
              </div>
              <div className="text-xl font-bold font-mono">
                {results.inferenceTimeMs}ms
              </div>
            </div>
          </div>
        )}

        {results && results.anomalyCount > 0 && (
          <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs font-bold text-destructive uppercase">High Confidence Anomalies Detected</p>
              <p className="text-xs text-muted-foreground">The model identified {results.anomalyCount} points exceeding the isolation threshold. Inspect the Z-axis for mechanical wear.</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

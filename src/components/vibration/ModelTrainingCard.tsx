"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { BrainCircuit, Cpu, Loader2, Save, Settings2 } from "lucide-react";
import { ModelHyperparameters, trainAnomalyModel, TrainedModel } from "@/lib/models/anomaly-model";
import { saveTrainedModel } from "@/app/lib/vibration-store";
import { useToast } from "@/hooks/use-toast";

interface ModelTrainingCardProps {
  trainingData: number[];
  onModelTrained: (model: TrainedModel) => void;
}

export function ModelTrainingCard({ trainingData, onModelTrained }: ModelTrainingCardProps) {
  const [params, setParams] = useState<ModelHyperparameters>({
    contamination: 0.1,
    n_estimators: 100,
  });
  const [isTraining, setIsTraining] = useState(false);
  const { toast } = useToast();

  const handleTrain = () => {
    if (trainingData.length === 0) {
      toast({
        variant: "destructive",
        title: "No Data",
        description: "Please collect a snapshot first to use as training data."
      });
      return;
    }

    setIsTraining(true);
    
    // Simulate training delay for UX
    setTimeout(() => {
      const model = trainAnomalyModel(trainingData, params);
      saveTrainedModel(model);
      onModelTrained(model);
      setIsTraining(false);
      
      toast({
        title: "Model Trained",
        description: `Isolation Forest optimized with ${params.n_estimators} estimators.`,
      });
    }, 800);
  };

  return (
    <Card className="bg-card border-border shadow-lg h-full">
      <CardHeader>
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <Settings2 className="h-4 w-4 text-primary" />
          Model Training Configuration
        </CardTitle>
        <CardDescription>Configure Isolation Forest hyperparameters using the current snapshot.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Contamination ({params.contamination})</Label>
              <span className="text-[10px] bg-muted px-1.5 rounded font-mono">{(params.contamination * 100).toFixed(0)}%</span>
            </div>
            <Slider 
              value={[params.contamination]} 
              min={0.01} 
              max={0.5} 
              step={0.01} 
              onValueChange={([val]) => setParams(prev => ({ ...prev, contamination: val }))}
            />
            <p className="text-[10px] text-muted-foreground italic">Expected proportion of outliers in the data.</p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">N-Estimators ({params.n_estimators})</Label>
            </div>
            <Slider 
              value={[params.n_estimators]} 
              min={10} 
              max={200} 
              step={10} 
              onValueChange={([val]) => setParams(prev => ({ ...prev, n_estimators: val }))}
            />
            <p className="text-[10px] text-muted-foreground italic">Number of base estimators in the ensemble.</p>
          </div>
        </div>

        <Button 
          onClick={handleTrain} 
          disabled={isTraining || trainingData.length === 0}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {isTraining ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <BrainCircuit className="mr-2 h-4 w-4" />
          )}
          Commence Model Training
        </Button>
      </CardContent>
    </Card>
  );
}

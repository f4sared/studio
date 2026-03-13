"use client";

import { useState, useEffect } from 'react';
import { useVibrationSimulator } from '@/app/hooks/use-vibration-simulator';
import { LiveMonitor } from '@/components/vibration/LiveMonitor';
import { CollectedDataView } from '@/components/vibration/CollectedDataView';
import { ControlPanel } from '@/components/vibration/ControlPanel';
import { ModelTrainingCard } from '@/components/vibration/ModelTrainingCard';
import { InferenceCard } from '@/components/vibration/InferenceCard';
import { saveCollectedData, getStoredData, getTrainedModel, CollectedEntry } from '@/app/lib/vibration-store';
import { TrainedModel } from '@/lib/models/anomaly-model';
import { useToast } from '@/hooks/use-toast';
import { Activity, LayoutDashboard, Settings, Info, Cpu, BrainCircuit } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function VibraMonitor() {
  const [isAbnormal, setIsAbnormal] = useState(false);
  const [collectedEntry, setCollectedEntry] = useState<CollectedEntry | null>(null);
  const [activeModel, setActiveModel] = useState<TrainedModel | null>(null);
  
  const { liveData, collectLatest } = useVibrationSimulator(isAbnormal);
  const { toast } = useToast();

  // Load persistent data on mount
  useEffect(() => {
    const stored = getStoredData();
    if (stored) {
      setCollectedEntry(stored);
    }
    const model = getTrainedModel();
    if (model) {
      setActiveModel(model);
    }
  }, []);

  const handleCollect = () => {
    const data = collectLatest();
    if (data.length < 50) {
      toast({
        variant: "destructive",
        title: "Insufficient Data",
        description: `Only ${data.length} points available. Need 50.`,
      });
      return [];
    }

    saveCollectedData(data);
    const newEntry = {
      timestamp: new Date().toISOString(),
      vibrationData: data,
    };
    setCollectedEntry(newEntry);
    
    toast({
      title: "Data Collected",
      description: "Last 50 points captured successfully.",
    });
    return data;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navigation */}
      <header className="border-b border-border bg-card/30 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg shadow-lg shadow-primary/20">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">VibraMonitor</h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold">Industrial Grade Monitoring</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-muted rounded-full border border-border">
              <div className={`h-2 w-2 rounded-full ${activeModel ? 'bg-green-500' : 'bg-muted-foreground'}`} />
              <span className="text-[10px] font-bold uppercase text-muted-foreground">
                {activeModel ? 'Model Active' : 'No Active Model'}
              </span>
            </div>
            <button className="text-muted-foreground hover:text-foreground transition-colors p-2">
              <Settings className="h-5 w-5" />
            </button>
            <div className="h-8 w-8 rounded-full bg-secondary border border-border flex items-center justify-center">
              <span className="text-xs font-bold">JD</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1400px] mx-auto w-full p-6 space-y-8">
        {/* Real-time Header & Controls */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <LayoutDashboard className="h-6 w-6 text-primary" />
                Live Telemetry
              </h2>
              <p className="text-sm text-muted-foreground">Monitoring Z-Axis motor performance in real-time.</p>
            </div>
          </div>

          <LiveMonitor data={liveData} />
          
          <ControlPanel 
            isAbnormal={isAbnormal} 
            onToggleAbnormal={setIsAbnormal} 
            onCollect={handleCollect}
          />
        </section>

        {/* Analytics Section */}
        <section className="space-y-6 pt-6 border-t border-border">
          <Tabs defaultValue="snapshot" className="w-full">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold">Edge ML Workspace</h2>
                <p className="text-sm text-muted-foreground">Train and deploy Isolation Forest models on vibration snapshots.</p>
              </div>
              <TabsList className="bg-muted">
                <TabsTrigger value="snapshot" className="flex items-center gap-2">
                   Snapshot
                </TabsTrigger>
                <TabsTrigger value="ml" className="flex items-center gap-2">
                  <BrainCircuit className="h-3 w-3" />
                  Model Ops
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="snapshot" className="mt-0">
              <CollectedDataView 
                vibrationData={collectedEntry?.vibrationData || []} 
                timestamp={collectedEntry?.timestamp}
              />
            </TabsContent>

            <TabsContent value="ml" className="mt-0 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ModelTrainingCard 
                  trainingData={collectedEntry?.vibrationData || []} 
                  onModelTrained={setActiveModel}
                />
                <InferenceCard 
                  model={activeModel} 
                  onCollectAndInfer={handleCollect}
                />
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-border bg-card/20 py-8 px-6">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} VibraMonitor Pro. ML Instance: v1.0.4</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="hover:text-primary transition-colors">Safety Protocols</a>
            <a href="#" className="hover:text-primary transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

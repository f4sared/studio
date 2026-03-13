"use client";

import { useState, useEffect } from 'react';
import { useVibrationSimulator } from '@/app/hooks/use-vibration-simulator';
import { LiveMonitor } from '@/components/vibration/LiveMonitor';
import { CollectedDataView } from '@/components/vibration/CollectedDataView';
import { ControlPanel } from '@/components/vibration/ControlPanel';
import { saveCollectedData, getStoredData, CollectedEntry } from '@/app/lib/vibration-store';
import { useToast } from '@/hooks/use-toast';
import { Activity, LayoutDashboard, Settings, Info } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function VibraMonitor() {
  const [isAbnormal, setIsAbnormal] = useState(false);
  const [collectedEntry, setCollectedEntry] = useState<CollectedEntry | null>(null);
  const { liveData, collectLatest } = useVibrationSimulator(isAbnormal);
  const { toast } = useToast();

  // Load persistent data on mount
  useEffect(() => {
    const stored = getStoredData();
    if (stored) {
      setCollectedEntry(stored);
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
      return;
    }

    saveCollectedData(data);
    const newEntry = {
      timestamp: new Date().toISOString(),
      vibrationData: data,
    };
    setCollectedEntry(newEntry);
    
    toast({
      title: "Data Collected",
      description: "Last 50 points captured successfully for analysis.",
    });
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
            <button className="text-muted-foreground hover:text-foreground transition-colors p-2">
              <Settings className="h-5 w-5" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors p-2">
              <Info className="h-5 w-5" />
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
            <div className="flex items-center justify-between mb-6">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold">Deep Analysis</h2>
                <p className="text-sm text-muted-foreground">Historical snapshots and AI-powered health insights.</p>
              </div>
              <TabsList className="bg-muted">
                <TabsTrigger value="snapshot">Last Snapshot</TabsTrigger>
                <TabsTrigger value="trends" disabled>Trends (WIP)</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="snapshot" className="mt-0">
              <CollectedDataView 
                vibrationData={collectedEntry?.vibrationData || []} 
                timestamp={collectedEntry?.timestamp}
              />
            </TabsContent>
          </Tabs>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-border bg-card/20 py-8 px-6">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} VibraMonitor Pro. System Operational.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="hover:text-primary transition-colors">API Reference</a>
            <a href="#" className="hover:text-primary transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
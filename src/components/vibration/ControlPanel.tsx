"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Database, Zap, ZapOff } from "lucide-react";

interface ControlPanelProps {
  isAbnormal: boolean;
  onToggleAbnormal: (val: boolean) => void;
  onCollect: () => void;
}

export function ControlPanel({ isAbnormal, onToggleAbnormal, onCollect }: ControlPanelProps) {
  return (
    <Card className="bg-card border-border shadow-lg">
      <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${isAbnormal ? 'bg-destructive/20' : 'bg-primary/20'}`}>
              {isAbnormal ? (
                <Zap className="h-5 w-5 text-destructive" />
              ) : (
                <ZapOff className="h-5 w-5 text-primary" />
              )}
            </div>
            <div className="space-y-0.5">
              <Label htmlFor="simulation-mode" className="text-sm font-semibold">Simulation Mode</Label>
              <p className="text-xs text-muted-foreground">
                {isAbnormal ? 'Abnormal (Periodic Spikes)' : 'Regular (Stable Noise)'}
              </p>
            </div>
            <Switch 
              id="simulation-mode" 
              checked={isAbnormal} 
              onCheckedChange={onToggleAbnormal}
            />
          </div>

          <div className="hidden md:block h-8 w-px bg-border" />

          {isAbnormal && (
            <div className="flex items-center gap-2 text-destructive animate-pulse">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Anomalies Detected</span>
            </div>
          )}
        </div>

        <Button 
          onClick={onCollect}
          size="lg"
          className="w-full md:w-auto bg-primary text-primary-foreground hover:bg-primary/90 shadow-md transition-all active:scale-95"
        >
          <Database className="mr-2 h-4 w-4" />
          Collect Snapshot (50 pts)
        </Button>
      </CardContent>
    </Card>
  );
}
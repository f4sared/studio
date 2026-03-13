"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { VibrationPoint } from "@/app/hooks/use-vibration-simulator";
import { Activity } from "lucide-react";

interface LiveMonitorProps {
  data: VibrationPoint[];
}

export function LiveMonitor({ data }: LiveMonitorProps) {
  const latestValue = data.length > 0 ? data[data.length - 1].value : 0;
  
  const chartData = data.map((d, i) => ({
    time: i,
    val: d.value,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <Card className="lg:col-span-1 bg-card border-border shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Current RMS (Z-Axis)</CardTitle>
          <Activity className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-primary">
            {latestValue.toFixed(3)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Updating every 1.0s
          </p>
        </CardContent>
      </Card>

      <Card className="lg:col-span-3 bg-card border-border shadow-lg overflow-hidden">
        <CardHeader className="pb-0">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Live Vibration Stream
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis hide dataKey="time" />
              <YAxis 
                domain={[0, 6]} 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                itemStyle={{ color: 'hsl(var(--primary))' }}
                labelStyle={{ display: 'none' }}
              />
              <Line 
                type="monotone" 
                dataKey="val" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2} 
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
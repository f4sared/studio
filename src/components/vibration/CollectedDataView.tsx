"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Button } from "@/components/ui/button";
import { BrainCircuit, Database, Download, History, Loader2, Sparkles, TrendingUp } from "lucide-react";
import { getAiAnomalyInsights } from "@/ai/flows/ai-anomaly-insights";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CollectedDataViewProps {
  vibrationData: number[];
  timestamp?: string;
}

export function CollectedDataView({ vibrationData, timestamp }: CollectedDataViewProps) {
  const [insights, setInsights] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Reset insights when new data is collected
    setInsights(null);
  }, [vibrationData]);

  if (vibrationData.length === 0) {
    return (
      <Card className="bg-card/50 border-dashed border-2 flex flex-col items-center justify-center p-12 text-center">
        <div className="bg-muted p-4 rounded-full mb-4">
          <Database className="h-8 w-8 text-muted-foreground" />
        </div>
        <CardTitle className="text-xl">No Data Collected</CardTitle>
        <CardDescription>Click "Collect Snapshot" to capture the latest 50 data points for analysis.</CardDescription>
      </Card>
    );
  }

  const chartData = vibrationData.map((val, i) => ({
    index: i + 1,
    value: val,
  }));

  const handleAnalyze = async () => {
    if (vibrationData.length !== 50) {
      toast({
        variant: "destructive",
        title: "Incomplete Dataset",
        description: "Need exactly 50 points for AI analysis."
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await getAiAnomalyInsights({ vibrationData: vibrationData as [number, ...number[]] & { length: 50 } });
      setInsights(result.insights);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Could not generate AI insights at this time."
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/3 space-y-6">
           <Card className="bg-card border-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <History className="h-4 w-4 text-accent" />
                Snapshot Metadata
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Captured At</p>
                  <p className="text-sm font-medium">{timestamp ? new Date(timestamp).toLocaleTimeString() : 'N/A'}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Samples</p>
                  <p className="text-sm font-medium">{vibrationData.length} Points</p>
                </div>
              </div>
              <Button 
                onClick={handleAnalyze} 
                disabled={isAnalyzing} 
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {isAnalyzing ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <BrainCircuit className="mr-2 h-4 w-4" />
                )}
                Generate AI Insights
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-accent" />
                Data Statistics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Mean</p>
                  <p className="text-sm font-medium">{(vibrationData.reduce((a, b) => a + b, 0) / vibrationData.length).toFixed(3)}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Max Peak</p>
                  <p className="text-sm font-medium">{Math.max(...vibrationData).toFixed(3)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="w-full md:w-2/3 bg-card border-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-accent" />
              Snapshot Visualization
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[250px] p-0 pr-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="index" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip 
                   contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                   itemStyle={{ color: 'hsl(var(--accent))' }}
                />
                <Area type="monotone" dataKey="value" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorVal)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {insights && (
        <Card className="bg-primary/10 border-primary/30 shadow-lg animate-in fade-in slide-in-from-top-4 duration-500">
          <CardHeader className="flex flex-row items-center gap-3">
            <div className="bg-primary p-2 rounded-lg">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-lg">AI Anomaly Analysis</CardTitle>
              <CardDescription>Generative maintenance insights based on vibration trends.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/90 leading-relaxed whitespace-pre-wrap italic">
              "{insights}"
            </p>
          </CardContent>
        </Card>
      )}

      <Card className="bg-card border-border shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base font-semibold">Raw Dataset (Last 50 Samples)</CardTitle>
          <Button variant="outline" size="sm" className="h-8">
            <Download className="h-3 w-3 mr-2" />
            Export CSV
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[400px]">
            <Table>
              <TableHeader className="bg-muted/50 sticky top-0 z-10">
                <TableRow>
                  <TableHead className="w-[100px]">Index</TableHead>
                  <TableHead>Time (Relative)</TableHead>
                  <TableHead className="text-right">RMS Value (Z)</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vibrationData.map((val, i) => (
                  <TableRow key={i} className="hover:bg-muted/30">
                    <TableCell className="font-mono text-muted-foreground">{i + 1}</TableCell>
                    <TableCell>{i}s ago</TableCell>
                    <TableCell className="text-right font-mono font-semibold">{val.toFixed(3)}</TableCell>
                    <TableCell className="text-right">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${val > 2.0 ? 'bg-destructive/20 text-destructive' : 'bg-green-500/20 text-green-500'}`}>
                        {val > 2.0 ? 'Anomaly' : 'Normal'}
                      </span>
                    </TableCell>
                  </TableRow>
                )).reverse()}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, PieChart } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function AnalyticsPanel() {
  const { data: predictions } = useQuery({
    queryKey: ["/api/predictions", { riskLevel: "high" }],
  });

  const { data: statistics } = useQuery({
    queryKey: ["/api/statistics"],
  });

  return (
    <div className="space-y-6">
      {/* AI Prediction Panel */}
      <Card data-testid="card-ai-predictions">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
            <Brain className="text-primary mr-2" />
            AI Prediction
          </h3>
          
          <div className="space-y-4">
            <div className="bg-accent/10 rounded-lg p-4">
              <h4 className="font-medium text-accent mb-1" data-testid="text-high-risk-title">High Risk Areas</h4>
              <p className="text-sm text-muted-foreground" data-testid="text-high-risk-location">
                Western Express Highway (Bandra-Andheri stretch)
              </p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-muted-foreground">Prediction confidence</span>
                <span className="text-sm font-medium text-accent" data-testid="text-confidence-high">92%</span>
              </div>
            </div>
            
            <div className="bg-destructive/10 rounded-lg p-4">
              <h4 className="font-medium text-destructive mb-1" data-testid="text-critical-formation-title">Critical Formation</h4>
              <p className="text-sm text-muted-foreground" data-testid="text-critical-formation-location">
                Expected in Powai area next week
              </p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-muted-foreground">Weather impact</span>
                <span className="text-sm font-medium text-destructive" data-testid="text-weather-impact">High</span>
              </div>
            </div>
            
            <Button variant="outline" className="w-full" data-testid="button-detailed-analysis">
              View Detailed Analysis
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Analytics */}
      <Card data-testid="card-quick-analytics">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
            <PieChart className="text-primary mr-2" />
            This Month
          </h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">New Reports</span>
              <span className="font-semibold text-foreground" data-testid="text-new-reports">156</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Repairs Done</span>
              <span className="font-semibold text-secondary" data-testid="text-repairs-done">89</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">In Progress</span>
              <span className="font-semibold text-accent" data-testid="text-in-progress">34</span>
            </div>
            
            <div className="w-full bg-muted rounded-full h-2 mt-4">
              <div className="bg-secondary h-2 rounded-full" style={{ width: "67%" }} data-testid="progress-resolution-rate"></div>
            </div>
            <p className="text-xs text-muted-foreground text-center" data-testid="text-resolution-rate">67% Resolution Rate</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { AlertTriangle, Clock, Gavel, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";

export default function StatsCards() {
  const { data: statistics, isLoading } = useQuery({
    queryKey: ["/api/statistics"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-12 bg-muted rounded mb-3"></div>
              <div className="h-8 bg-muted rounded mb-1"></div>
              <div className="h-4 bg-muted rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const stats = {
    totalPotholes: statistics?.totalPotholes || 0,
    repairedPotholes: statistics?.repairedPotholes || 0,
    averageRepairTime: statistics?.averageRepairTime || 0,
    predictionAccuracy: statistics?.predictionAccuracy || 0,
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="stat-card hover-elevate" data-testid="card-total-potholes">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="text-primary text-xl" />
            </div>
            <Badge variant="secondary" className="bg-secondary/10 text-secondary">+12%</Badge>
          </div>
          <h3 className="text-2xl font-bold text-foreground" data-testid="text-total-potholes">{stats.totalPotholes.toLocaleString()}</h3>
          <p className="text-muted-foreground text-sm">Total Potholes Detected</p>
        </CardContent>
      </Card>
      
      <Card className="stat-card hover-elevate" data-testid="card-repaired-potholes">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
              <Gavel className="text-secondary text-xl" />
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">+8%</Badge>
          </div>
          <h3 className="text-2xl font-bold text-foreground" data-testid="text-repaired-potholes">{stats.repairedPotholes.toLocaleString()}</h3>
          <p className="text-muted-foreground text-sm">Repairs Completed</p>
        </CardContent>
      </Card>
      
      <Card className="stat-card hover-elevate" data-testid="card-avg-response-time">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Clock className="text-accent text-xl" />
            </div>
            <Badge variant="secondary" className="bg-secondary/10 text-secondary">-15%</Badge>
          </div>
          <h3 className="text-2xl font-bold text-foreground" data-testid="text-avg-response-time">{stats.averageRepairTime} days</h3>
          <p className="text-muted-foreground text-sm">Avg Response Time</p>
        </CardContent>
      </Card>
      
      <Card className="stat-card hover-elevate" data-testid="card-prediction-accuracy">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-chart-4/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-purple-600 text-xl" />
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">+25%</Badge>
          </div>
          <h3 className="text-2xl font-bold text-foreground" data-testid="text-prediction-accuracy">{stats.predictionAccuracy}%</h3>
          <p className="text-muted-foreground text-sm">Prediction Accuracy</p>
        </CardContent>
      </Card>
    </div>
  );
}

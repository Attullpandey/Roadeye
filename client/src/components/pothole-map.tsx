import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";

interface PotholeMapProps {
  selectedState: string;
}

export default function PotholeMap({ selectedState }: PotholeMapProps) {
  const { data: potholes, isLoading } = useQuery({
    queryKey: ["/api/potholes", { state: selectedState }],
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-destructive";
      case "medium":
        return "bg-accent";
      case "low":
        return "bg-secondary";
      default:
        return "bg-muted-foreground";
    }
  };

  const getSeverityCount = (severity: string) => {
    if (!potholes || !Array.isArray(potholes)) return 0;
    return potholes.filter((p: any) => p.severity === severity).length;
  };

  if (isLoading) {
    return (
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-6 bg-muted rounded mb-6"></div>
            <div className="h-96 bg-muted rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mb-6" data-testid="card-pothole-map">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-foreground" data-testid="text-map-title">
            Live Pothole Map - {selectedState}
          </h3>
          <div className="flex space-x-2">
            <Button size="sm" data-testid="button-live-view">Live View</Button>
            <Button variant="ghost" size="sm" data-testid="button-historical">Historical</Button>
          </div>
        </div>
        
        {/* Interactive Map Container */}
        <div className="map-container h-96 mb-4" data-testid="map-container">
          {/* Simulated Indian map background */}
          <div className="w-full h-full bg-gradient-to-br from-green-100 to-blue-100 relative">
            {/* Map landmarks overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary/20 mb-2 mx-auto" />
                <p className="text-muted-foreground font-medium">{selectedState} Interactive Map</p>
                <p className="text-sm text-muted-foreground">Major highways and city roads</p>
              </div>
            </div>
            
            {/* Pothole markers positioned across the state */}
            {Array.isArray(potholes) && potholes.map((pothole: any, index: number) => (
              <div
                key={pothole.id}
                className={`pothole-marker ${getSeverityColor(pothole.severity)}`}
                style={{
                  top: `${20 + (index * 15) % 60}%`,
                  left: `${30 + (index * 20) % 40}%`,
                }}
                title={`${pothole.location} - ${pothole.severity} severity`}
                data-testid={`pothole-marker-${index}`}
              />
            ))}
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-destructive rounded-full"></div>
              <span className="text-muted-foreground" data-testid="text-severe-count">Severe ({getSeverityCount("high")})</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-muted-foreground" data-testid="text-moderate-count">Moderate ({getSeverityCount("medium")})</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-secondary rounded-full"></div>
              <span className="text-muted-foreground" data-testid="text-minor-count">Minor ({getSeverityCount("low")})</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-primary hover:underline" data-testid="button-fullscreen">
            View Full Screen
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

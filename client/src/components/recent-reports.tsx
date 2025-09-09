import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Construction } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";

export default function RecentReports() {
  const { data: reports, isLoading } = useQuery({
    queryKey: ["/api/reports"],
  });

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive";
      case "medium":
        return "secondary";
      case "low":
        return "outline";
      default:
        return "outline";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-primary/10 text-primary";
      case "medium":
        return "bg-accent/10 text-accent";
      case "low":
        return "bg-secondary/10 text-secondary";
      default:
        return "bg-muted/10 text-muted-foreground";
    }
  };

  if (isLoading) {
    return (
      <Card className="mt-6">
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-6 bg-muted rounded mb-4"></div>
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg mb-4">
                <div className="w-12 h-12 bg-muted rounded-lg"></div>
                <div className="flex-1">
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-3 bg-muted rounded mb-1"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                </div>
                <div className="w-20 h-8 bg-muted rounded"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-6" data-testid="card-recent-reports">
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="text-recent-reports-title">Recent Reports</h3>
        <div className="space-y-4">
          {!Array.isArray(reports) || reports.length === 0 ? (
            <div className="text-center py-8">
              <Construction className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No recent reports found</p>
            </div>
          ) : (
            Array.isArray(reports) && reports.map((report: any, index: number) => (
              <div key={report.id} className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg indian-flag-border" data-testid={`report-item-${index}`}>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getSeverityColor(report.severity)}`}>
                  <Construction className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground" data-testid={`text-report-location-${index}`}>
                    {report.location}, {report.city}
                  </h4>
                  <p className="text-sm text-muted-foreground" data-testid={`text-report-description-${index}`}>
                    {report.description || "Pothole reported"}
                  </p>
                  <div className="flex items-center space-x-3 mt-1">
                    <Badge 
                      variant={getSeverityVariant(report.severity)}
                      className="text-xs"
                      data-testid={`badge-severity-${index}`}
                    >
                      {report.severity.charAt(0).toUpperCase() + report.severity.slice(1)} Severity
                    </Badge>
                    <span className="text-xs text-muted-foreground" data-testid={`text-report-time-${index}`}>
                      {formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm" data-testid={`button-view-details-${index}`}>
                  View Details
                </Button>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}

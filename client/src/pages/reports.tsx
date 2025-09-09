import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Search, Filter, Download } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";
import Header from "@/components/header";

export default function Reports() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterState, setFilterState] = useState("all");
  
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
        return "bg-red-500/10 text-red-700 border-red-200";
      case "medium":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-200";
      case "low":
        return "bg-green-500/10 text-green-700 border-green-200";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <FileText className="text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-orange-600" data-testid="text-page-title">Reports Dashboard</h1>
                <p className="text-sm text-gray-600">रिपोर्ट डैशबोर्ड - View and manage all pothole reports</p>
              </div>
            </div>
            <Button className="btn-gradient" data-testid="button-download-reports">
              <Download className="w-4 h-4 mr-2" />
              Download Reports
            </Button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter Section */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search reports by location, description..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="input-search"
                />
              </div>
              <Select value={filterState} onValueChange={setFilterState}>
                <SelectTrigger className="w-48" data-testid="select-filter-state">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by state" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All States</SelectItem>
                  <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                  <SelectItem value="Karnataka">Karnataka</SelectItem>
                  <SelectItem value="Delhi">Delhi</SelectItem>
                  <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Reports Grid */}
        <div className="grid gap-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-green-600">All Reports</h2>
            <p className="text-gray-600">Showing {Array.isArray(reports) ? reports.length : 0} reports</p>
          </div>

          {isLoading ? (
            <div className="grid gap-4">
              {[...Array(5)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded mb-1"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                      </div>
                      <div className="w-24 h-8 bg-gray-200 rounded"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : !Array.isArray(reports) || reports.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No reports found</h3>
                <p className="text-gray-500">कोई रिपोर्ट नहीं मिली - Start by creating your first pothole report</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {reports.map((report: any, index: number) => (
                <Card key={report.id} className="hover:shadow-lg transition-shadow" data-testid={`report-card-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${getSeverityColor(report.severity)}`}>
                          <FileText className="w-8 h-8" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-bold text-orange-700 mb-1" data-testid={`text-report-location-${index}`}>
                            {report.location}
                          </h3>
                          <p className="text-yellow-600 font-semibold mb-2">{report.city}, {report.state}</p>
                          <p className="text-gray-600 mb-3" data-testid={`text-report-description-${index}`}>
                            {report.description || "Pothole reported"}
                          </p>
                          <div className="flex items-center space-x-4">
                            <Badge 
                              variant={getSeverityVariant(report.severity)}
                              className="text-xs"
                              data-testid={`badge-severity-${index}`}
                            >
                              {report.severity.charAt(0).toUpperCase() + report.severity.slice(1)} Priority
                            </Badge>
                            <span className="text-sm text-gray-500" data-testid={`text-report-time-${index}`}>
                              {formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })}
                            </span>
                            {report.reporterName && (
                              <span className="text-sm text-blue-600">by {report.reporterName}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" data-testid={`button-view-${index}`}>
                          View Details
                        </Button>
                        <Button variant="outline" size="sm" data-testid={`button-edit-${index}`}>
                          Edit Status
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <Card className="stat-card">
            <CardContent className="p-6 text-center">
              <h4 className="text-2xl font-bold text-red-600">156</h4>
              <p className="text-gray-600">High Priority</p>
            </CardContent>
          </Card>
          <Card className="stat-card">
            <CardContent className="p-6 text-center">
              <h4 className="text-2xl font-bold text-yellow-600">234</h4>
              <p className="text-gray-600">Medium Priority</p>
            </CardContent>
          </Card>
          <Card className="stat-card">
            <CardContent className="p-6 text-center">
              <h4 className="text-2xl font-bold text-green-600">89</h4>
              <p className="text-gray-600">Low Priority</p>
            </CardContent>
          </Card>
          <Card className="stat-card">
            <CardContent className="p-6 text-center">
              <h4 className="text-2xl font-bold text-blue-600">67%</h4>
              <p className="text-gray-600">Resolution Rate</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Layers, Search, RefreshCw, Settings } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Header from "@/components/header";

export default function LiveMap() {
  const [selectedState, setSelectedState] = useState<string>("Maharashtra");
  const [mapView, setMapView] = useState<string>("standard");
  
  const { data: potholes, isLoading } = useQuery({
    queryKey: ["/api/potholes", { state: selectedState }],
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-500";
      case "medium":
        return "bg-yellow-500";
      case "low":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const getSeverityCount = (severity: string) => {
    if (!potholes || !Array.isArray(potholes)) return 0;
    return potholes.filter((p: any) => p.severity === severity).length;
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
                <MapPin className="text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-orange-600" data-testid="text-page-title">Live Map</h1>
                <p className="text-sm text-gray-600">लाइव मैप - Real-time pothole monitoring across India</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Map Controls Sidebar */}
          <div className="lg:col-span-1">
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-green-600 mb-4">Map Controls</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Select State</label>
                    <Select value={selectedState} onValueChange={setSelectedState}>
                      <SelectTrigger data-testid="select-state">
                        <SelectValue placeholder="Select State" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                        <SelectItem value="Karnataka">Karnataka</SelectItem>
                        <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                        <SelectItem value="Delhi">Delhi</SelectItem>
                        <SelectItem value="Gujarat">Gujarat</SelectItem>
                        <SelectItem value="Rajasthan">Rajasthan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Map View</label>
                    <Select value={mapView} onValueChange={setMapView}>
                      <SelectTrigger data-testid="select-map-view">
                        <SelectValue placeholder="Select View" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard</SelectItem>
                        <SelectItem value="satellite">Satellite</SelectItem>
                        <SelectItem value="terrain">Terrain</SelectItem>
                        <SelectItem value="hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Legend */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-blue-600 mb-4">Legend</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                    <div>
                      <span className="text-red-700 font-semibold">High Priority ({getSeverityCount("high")})</span>
                      <p className="text-xs text-gray-600">Dangerous potholes requiring immediate attention</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                    <div>
                      <span className="text-yellow-700 font-semibold">Medium Priority ({getSeverityCount("medium")})</span>
                      <p className="text-xs text-gray-600">Moderate damage affecting road quality</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <div>
                      <span className="text-green-700 font-semibold">Low Priority ({getSeverityCount("low")})</span>
                      <p className="text-xs text-gray-600">Minor surface issues</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-purple-600 mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Potholes:</span>
                    <span className="font-bold text-orange-600">{Array.isArray(potholes) ? potholes.length : 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">State Coverage:</span>
                    <span className="font-bold text-green-600">28 States</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Updated:</span>
                    <span className="font-bold text-blue-600">2 mins ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Map Area */}
          <div className="lg:col-span-3">
            <Card className="h-[600px]">
              <CardContent className="p-6 h-full">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-orange-600">
                    Interactive Map - {selectedState}
                  </h3>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Layers className="w-4 h-4 mr-2" />
                      Layers
                    </Button>
                    <Button size="sm" className="btn-gradient">
                      <Search className="w-4 h-4 mr-2" />
                      Search Location
                    </Button>
                  </div>
                </div>
                
                {/* Interactive Map Container */}
                <div className="w-full h-full bg-gradient-to-br from-green-100 via-blue-50 to-yellow-50 rounded-lg relative overflow-hidden border-2 border-gray-200" data-testid="map-container">
                  {/* Map background overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-24 h-24 text-primary/30 mb-4 mx-auto" />
                      <h4 className="text-2xl font-bold text-gray-600 mb-2">{selectedState} Live Map</h4>
                      <p className="text-lg text-gray-500">Real-time pothole monitoring system</p>
                      <p className="text-sm text-gray-400 mt-2">जीवंत सड़क निगरानी प्रणाली</p>
                    </div>
                  </div>
                  
                  {/* Pothole markers positioned across the state */}
                  {Array.isArray(potholes) && potholes.map((pothole: any, index: number) => (
                    <div
                      key={pothole.id}
                      className={`absolute w-4 h-4 ${getSeverityColor(pothole.severity)} rounded-full border-2 border-white shadow-lg cursor-pointer transition-transform hover:scale-150 z-10`}
                      style={{
                        top: `${15 + (index * 12) % 70}%`,
                        left: `${20 + (index * 15) % 60}%`,
                      }}
                      title={`${pothole.location} - ${pothole.severity} priority`}
                      data-testid={`pothole-marker-${index}`}
                    />
                  ))}

                  {/* Sample road network overlay */}
                  <div className="absolute inset-0 pointer-events-none">
                    <svg className="w-full h-full opacity-20">
                      <path
                        d="M50 100 Q150 50 250 100 T450 100"
                        stroke="#666"
                        strokeWidth="3"
                        fill="none"
                        className="highway-line"
                      />
                      <path
                        d="M100 200 Q200 150 300 200 T500 200"
                        stroke="#999"
                        strokeWidth="2"
                        fill="none"
                        className="main-road-line"
                      />
                      <path
                        d="M75 300 L175 280 L275 300 L375 290 L475 300"
                        stroke="#BBB"
                        strokeWidth="1"
                        fill="none"
                        className="local-road-line"
                      />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold text-indigo-600 mb-4">Recent Activity</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                <h4 className="font-bold text-red-700">New High Priority Report</h4>
                <p className="text-sm text-red-600">Mumbai - Linking Road intersection</p>
                <p className="text-xs text-gray-500">2 minutes ago</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-bold text-green-700">Repair Completed</h4>
                <p className="text-sm text-green-600">Pune - FC Road pothole fixed</p>
                <p className="text-xs text-gray-500">15 minutes ago</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-bold text-blue-700">System Update</h4>
                <p className="text-sm text-blue-600">Map data refreshed for Karnataka</p>
                <p className="text-xs text-gray-500">1 hour ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
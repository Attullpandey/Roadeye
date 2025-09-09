import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, TrendingUp, Brain, Download, Calendar, AlertTriangle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Header from "@/components/header";

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("30d");
  const [selectedState, setSelectedState] = useState("Maharashtra");
  
  const { data: statistics } = useQuery({
    queryKey: ["/api/statistics"],
  });

  const { data: stateDistribution } = useQuery({
    queryKey: ["/api/analytics/state-distribution"],
  });

  const { data: predictions } = useQuery({
    queryKey: ["/api/predictions"],
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <BarChart3 className="text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-orange-600" data-testid="text-page-title">Analytics Dashboard</h1>
                <p className="text-sm text-gray-600">विश्लेषण डैशबोर्ड - Advanced insights and predictions</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32">
                  <Calendar className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 3 months</SelectItem>
                  <SelectItem value="1y">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Button className="btn-gradient">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="stat-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="text-red-600 w-6 h-6" />
                </div>
                <Badge variant="secondary" className="bg-green-500/10 text-green-600">+12%</Badge>
              </div>
              <h3 className="text-3xl font-bold text-red-600">{statistics?.totalPotholes || 0}</h3>
              <p className="text-gray-600 text-sm">Total Potholes Detected</p>
              <p className="text-xs text-gray-500 mt-1">कुल गड्ढे खोजे गए</p>
            </CardContent>
          </Card>
          
          <Card className="stat-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-green-600 w-6 h-6" />
                </div>
                <Badge variant="secondary" className="bg-blue-500/10 text-blue-600">+8%</Badge>
              </div>
              <h3 className="text-3xl font-bold text-green-600">{statistics?.repairedPotholes || 0}</h3>
              <p className="text-gray-600 text-sm">Repairs Completed</p>
              <p className="text-xs text-gray-500 mt-1">मरम्मत पूर्ण</p>
            </CardContent>
          </Card>
          
          <Card className="stat-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                  <Calendar className="text-yellow-600 w-6 h-6" />
                </div>
                <Badge variant="secondary" className="bg-green-500/10 text-green-600">-15%</Badge>
              </div>
              <h3 className="text-3xl font-bold text-yellow-600">{statistics?.averageRepairTime || 0} days</h3>
              <p className="text-gray-600 text-sm">Avg Response Time</p>
              <p className="text-xs text-gray-500 mt-1">औसत प्रतिक्रिया समय</p>
            </CardContent>
          </Card>
          
          <Card className="stat-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                  <Brain className="text-purple-600 w-6 h-6" />
                </div>
                <Badge variant="secondary" className="bg-green-500/10 text-green-600">+25%</Badge>
              </div>
              <h3 className="text-3xl font-bold text-purple-600">{statistics?.predictionAccuracy || 0}%</h3>
              <p className="text-gray-600 text-sm">AI Accuracy</p>
              <p className="text-xs text-gray-500 mt-1">AI सटीकता</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Trend Analysis */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-blue-600 mb-6">Trend Analysis</h3>
              <div className="h-64 bg-gradient-to-t from-blue-50 to-transparent rounded-lg flex items-end justify-center space-x-2 p-4">
                {/* Mock chart bars */}
                <div className="bg-blue-500 w-8 h-32 rounded-t flex items-end justify-center text-white text-xs pb-1">32</div>
                <div className="bg-blue-600 w-8 h-40 rounded-t flex items-end justify-center text-white text-xs pb-1">40</div>
                <div className="bg-blue-500 w-8 h-24 rounded-t flex items-end justify-center text-white text-xs pb-1">24</div>
                <div className="bg-blue-600 w-8 h-48 rounded-t flex items-end justify-center text-white text-xs pb-1">48</div>
                <div className="bg-blue-500 w-8 h-36 rounded-t flex items-end justify-center text-white text-xs pb-1">36</div>
                <div className="bg-blue-600 w-8 h-28 rounded-t flex items-end justify-center text-white text-xs pb-1">28</div>
                <div className="bg-blue-500 w-8 h-44 rounded-t flex items-end justify-center text-white text-xs pb-1">44</div>
              </div>
              <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
              <p className="text-center text-green-600 font-semibold mt-4">
                ↗ 18% increase from last week
              </p>
            </CardContent>
          </Card>

          {/* State Distribution */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-green-600 mb-6">State-wise Distribution</h3>
              <div className="space-y-4">
                {[
                  { state: "Maharashtra", count: 445, color: "bg-red-500", percentage: 35 },
                  { state: "Karnataka", count: 312, color: "bg-yellow-500", percentage: 25 },
                  { state: "Delhi", count: 289, color: "bg-blue-500", percentage: 23 },
                  { state: "Tamil Nadu", count: 201, color: "bg-green-500", percentage: 17 }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 ${item.color} rounded`}></div>
                      <span className="text-gray-700 font-medium">{item.state}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.percentage}%` }}></div>
                      </div>
                      <span className="font-bold text-orange-600 w-12 text-right">{item.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Predictions */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-purple-600 mb-6 flex items-center">
                <Brain className="mr-2" />
                AI Predictions
              </h3>
              <div className="space-y-4">
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <h4 className="font-bold text-red-700 mb-1">Critical Formation Predicted</h4>
                  <p className="text-sm text-red-600 mb-2">Mumbai - Western Express Highway</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="destructive" className="text-xs">High Risk</Badge>
                    <span className="text-sm font-bold text-red-600">92% Confidence</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Expected in next 7 days</p>
                </div>
                
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h4 className="font-bold text-yellow-700 mb-1">Moderate Risk Area</h4>
                  <p className="text-sm text-yellow-600 mb-2">Bangalore - Electronic City</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs bg-yellow-500/10 text-yellow-700">Medium Risk</Badge>
                    <span className="text-sm font-bold text-yellow-600">78% Confidence</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Expected in next 14 days</p>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-bold text-blue-700 mb-1">Weather Impact Analysis</h4>
                  <p className="text-sm text-blue-600 mb-2">Monsoon season predictions ready</p>
                  <Badge variant="secondary" className="text-xs bg-blue-500/10 text-blue-700">Updated</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-indigo-600 mb-6">Performance Metrics</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 font-medium">Resolution Rate</span>
                    <span className="font-bold text-green-600">73%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-green-500 h-3 rounded-full" style={{ width: "73%" }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 font-medium">Detection Accuracy</span>
                    <span className="font-bold text-blue-600">87%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-blue-500 h-3 rounded-full" style={{ width: "87%" }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 font-medium">Response Time</span>
                    <span className="font-bold text-yellow-600">4.2 days</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-yellow-500 h-3 rounded-full" style={{ width: "65%" }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 font-medium">Citizen Satisfaction</span>
                    <span className="font-bold text-purple-600">4.1/5</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-purple-500 h-3 rounded-full" style={{ width: "82%" }}></div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-bold text-gray-700 mb-2">Key Insights</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Peak reporting hours: 8-10 AM & 6-8 PM</li>
                  <li>• Monsoon season shows 3x increase in reports</li>
                  <li>• Highway potholes have 40% faster resolution</li>
                  <li>• AI predictions are 92% accurate for high-risk areas</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
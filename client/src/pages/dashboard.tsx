import { MapPin, Construction, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StatsCards from "@/components/stats-cards";
import PotholeMap from "@/components/pothole-map";
import ReportForm from "@/components/report-form";
import RecentReports from "@/components/recent-reports";
import AnalyticsPanel from "@/components/analytics-panel";
import { useState } from "react";

export default function Dashboard() {
  const [selectedState, setSelectedState] = useState<string>("Maharashtra");

  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="header-glass shadow-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Construction className="text-primary-foreground text-xl" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground" data-testid="text-app-title">RoadWatch India</h1>
                <p className="text-xs text-muted-foreground">सड़क निगरानी प्रणाली</p>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-6">
              <a href="/dashboard" className="text-primary font-medium" data-testid="link-dashboard">Dashboard</a>
              <a href="/reports" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-report">Reports</a>
              <a href="/live-map" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-map">Live Map</a>
              <a href="/analytics" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-analytics">Analytics</a>
            </nav>
            
            <div className="flex items-center space-x-3">
              <Button className="btn-gradient" data-testid="button-report-issue">
                <MapPin className="w-4 h-4 mr-2" />
                Report Issue
              </Button>
              <a href="/login" className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                <User className="w-4 h-4 text-muted-foreground" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section with Stats */}
        <section className="mb-8">
          <div className="indian-gradient rounded-lg p-8 mb-6 text-white shadow-xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <h2 className="text-4xl font-bold mb-3 text-white drop-shadow-lg" data-testid="text-welcome-heading">स्वागत है! Welcome to RoadWatch India</h2>
                <p className="text-white text-xl font-medium drop-shadow-md">AI-powered pothole detection for safer Indian roads</p>
              </div>
              <div className="mt-6 md:mt-0">
                <Select value={selectedState} onValueChange={setSelectedState}>
                  <SelectTrigger className="bg-white border-2 border-white text-gray-900 font-semibold min-w-[200px] h-12" data-testid="select-state">
                    <SelectValue placeholder="Select State" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-2 border-gray-200">
                    <SelectItem value="Maharashtra" className="text-gray-900 hover:bg-orange-50">Maharashtra</SelectItem>
                    <SelectItem value="Karnataka" className="text-gray-900 hover:bg-orange-50">Karnataka</SelectItem>
                    <SelectItem value="Tamil Nadu" className="text-gray-900 hover:bg-orange-50">Tamil Nadu</SelectItem>
                    <SelectItem value="Delhi" className="text-gray-900 hover:bg-orange-50">Delhi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          <StatsCards />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Map Section */}
          <div className="lg:col-span-2">
            <PotholeMap selectedState={selectedState} />
            <RecentReports />
          </div>

          {/* Sidebar with Report Form and Analytics */}
          <div className="space-y-6">
            <ReportForm />
            <AnalyticsPanel />
          </div>
        </div>

        {/* Bottom Analytics Dashboard */}
        <section className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card rounded-lg shadow-sm border border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4" data-testid="text-state-distribution-title">State-wise Distribution</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-primary rounded"></div>
                    <span className="text-foreground">Maharashtra</span>
                  </div>
                  <span className="font-medium text-foreground" data-testid="text-maharashtra-count">445</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-secondary rounded"></div>
                    <span className="text-foreground">Karnataka</span>
                  </div>
                  <span className="font-medium text-foreground" data-testid="text-karnataka-count">312</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-accent rounded"></div>
                    <span className="text-foreground">Delhi</span>
                  </div>
                  <span className="font-medium text-foreground" data-testid="text-delhi-count">289</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-chart-4 rounded"></div>
                    <span className="text-foreground">Tamil Nadu</span>
                  </div>
                  <span className="font-medium text-foreground" data-testid="text-tamilnadu-count">201</span>
                </div>
              </div>
            </div>
            
            <div className="bg-card rounded-lg shadow-sm border border-border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4" data-testid="text-weekly-trend-title">Weekly Trend</h3>
              <div className="h-32 bg-muted/30 rounded-lg flex items-end justify-center space-x-2 p-4">
                {/* Simulated chart bars */}
                <div className="bg-primary w-6 h-16 rounded-t"></div>
                <div className="bg-primary w-6 h-20 rounded-t"></div>
                <div className="bg-primary w-6 h-12 rounded-t"></div>
                <div className="bg-primary w-6 h-24 rounded-t"></div>
                <div className="bg-primary w-6 h-18 rounded-t"></div>
                <div className="bg-primary w-6 h-14 rounded-t"></div>
                <div className="bg-primary w-6 h-22 rounded-t"></div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Construction className="text-primary-foreground w-4 h-4" />
                </div>
                <span className="font-semibold text-foreground">RoadWatch India</span>
              </div>
              <p className="text-sm text-muted-foreground">Making Indian roads safer with AI-powered monitoring</p>
            </div>
            
            <div>
              <h4 className="font-medium text-foreground mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Dashboard</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Report Issue</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Analytics</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-foreground mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">API Documentation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-foreground mb-3">Government Initiative</h4>
              <p className="text-sm text-muted-foreground">Supported by Ministry of Construction Transport & Highways, Government of India</p>
            </div>
          </div>
          
          <div className="border-t border-border mt-6 pt-6 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">© 2024 RoadWatch India. All rights reserved.</p>
            <p className="text-sm text-muted-foreground mt-2 sm:mt-0">सड़क सुरक्षा हमारी प्राथमिकता</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

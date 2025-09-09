import { MapPin, Construction, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface HeaderProps {
  showReportButton?: boolean;
  showUserIcon?: boolean;
}

export default function Header({ showReportButton = true, showUserIcon = true }: HeaderProps) {
  const [location] = useLocation();
  
  const isActive = (path: string) => {
    if (path === "/dashboard" && (location === "/" || location === "/dashboard")) {
      return true;
    }
    return location === path;
  };

  return (
    <header className="header-glass shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Construction className="text-primary-foreground text-xl" />
            </div>
            <div>
              <a href="/dashboard" className="block">
                <h1 className="text-xl font-bold text-foreground" data-testid="text-app-title">RoadWatch India</h1>
                <p className="text-xs text-muted-foreground">सड़क निगरानी प्रणाली</p>
              </a>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <a 
              href="/dashboard" 
              className={`transition-colors ${isActive("/dashboard") ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}
              data-testid="link-dashboard"
            >
              Dashboard
            </a>
            <a 
              href="/reports" 
              className={`transition-colors ${isActive("/reports") ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}
              data-testid="link-reports"
            >
              Reports
            </a>
            <a 
              href="/live-map" 
              className={`transition-colors ${isActive("/live-map") ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}
              data-testid="link-live-map"
            >
              Live Map
            </a>
            <a 
              href="/analytics" 
              className={`transition-colors ${isActive("/analytics") ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}
              data-testid="link-analytics"
            >
              Analytics
            </a>
          </nav>
          
          <div className="flex items-center space-x-3">
            {showReportButton && (
              <Button className="btn-gradient" data-testid="button-report-issue">
                <MapPin className="w-4 h-4 mr-2" />
                Report Issue
              </Button>
            )}
            {showUserIcon && (
              <a 
                href="/login" 
                className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="link-user-profile"
              >
                <User className="w-4 h-4 text-muted-foreground" />
              </a>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
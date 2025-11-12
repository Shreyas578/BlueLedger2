import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/enhanced-button";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldCheck, 
  Leaf, 
  Building, 
  BarChart3, 
  Users, 
  Menu,
  Globe
} from "lucide-react";
import { useState } from "react";
import nccrBadge from "@/assets/nccr-badge.png";
import { useAuth } from "@/hooks/useAuth";

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { role } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: "/", label: "Home", icon: Globe },
    { path: "/marketplace", label: "Marketplace", icon: Leaf },
    { path: "/dashboard", label: "Dashboard", icon: BarChart3 },
    { path: "/transparency", label: "Transparency", icon: Users },
    { path: "/gov", label: "Gov Dashboard", icon: ShieldCheck },
    role === "company"
      ? { path: "/company", label: "Company Dashboard", icon: Building }
      : { path: "/company/login", label: "Company Login", icon: Building },
  ];

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 shadow-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Badge */}
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src={nccrBadge} 
                alt="NCCR Certified" 
                className="w-10 h-10"
              />
              <div>
                <h1 className="text-xl font-bold text-primary">Carbon Credit Marketplace</h1>
                <p className="text-xs text-muted-foreground">Government of India Initiative</p>
              </div>
            </Link>
            <Badge variant="secondary" className="bg-success-light text-success">
              <ShieldCheck className="w-3 h-3 mr-1" />
              NCCR Certified
            </Badge>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive(item.path) ? "government" : "ghost"}
                    size="sm"
                    className="flex items-center space-x-2"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link 
                    key={item.path} 
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button
                      variant={isActive(item.path) ? "government" : "ghost"}
                      className="w-full justify-start flex items-center space-x-2"
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
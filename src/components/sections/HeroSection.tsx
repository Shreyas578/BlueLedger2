import { Button } from "@/components/ui/enhanced-button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { 
  ShieldCheck, 
  Leaf, 
  Globe, 
  TrendingUp, 
  Award,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-bg.jpg";
import nccrBadge from "@/assets/nccr-badge.png";

const HeroSection = () => {
  const stats = [
    { label: "Total Credits Issued", value: "2,847,923", icon: Leaf },
    { label: "Projects Active", value: "347", icon: Globe },
    { label: "Credits Retired", value: "1,256,894", icon: Award },
    { label: "Companies Registered", value: "89", icon: TrendingUp },
  ];

  const certifications = [
    "NCCR Certified Platform",
    "Government Verified",
    "Blockchain Secured",
    "ISO 14064 Compliant"
  ];

  return (
    <div className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-overlay" />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            {/* Trust Badge */}
            <div className="mb-6">
              <Badge className="bg-accent text-accent-foreground shadow-trust">
                <img src={nccrBadge} alt="NCCR" className="w-4 h-4 mr-2" />
                Official Government Platform
              </Badge>
            </div>

            <h1 className="text-hero font-bold mb-6 leading-tight">
              India's Official
              <span className="block text-accent-light">Carbon Credit Marketplace</span>
            </h1>

            <p className="text-xl mb-8 text-gray-200 leading-relaxed">
              Secure, transparent trading of NCCR-certified carbon credits. 
              Supporting mangrove restoration and environmental conservation 
              through blockchain technology and government oversight.
            </p>

            {/* Certifications */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <ShieldCheck className="w-5 h-5 mr-2 text-accent-light" />
                Trusted & Verified
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    <span className="text-sm text-gray-200">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link to="/marketplace">
                <Button variant="trust" size="xl" className="group">
                  Browse Credits
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/onboarding">
                <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10">
                  Register Company
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="p-6 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/15 transition-colors">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 bg-accent/20 rounded-lg">
                      <Icon className="w-5 h-5 text-accent-light" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
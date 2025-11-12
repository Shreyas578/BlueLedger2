import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Globe, 
  TrendingUp, 
  Users, 
  CheckCircle,
  ArrowRight,
  Leaf,
  Building,
  Award
} from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: "Government Verified",
      description: "All credits are NCCR-certified and government verified for complete transparency and trust."
    },
    {
      icon: Globe,
      title: "Blockchain Secured",
      description: "Powered by Polygon Mumbai testnet for immutable record keeping and transparent transactions."
    },
    {
      icon: TrendingUp,
      title: "Real Impact",
      description: "Direct contribution to mangrove restoration and environmental conservation projects."
    },
    {
      icon: Users,
      title: "Corporate KYC",
      description: "Secure onboarding with comprehensive KYC verification for all participating companies."
    }
  ];

  const processes = [
    {
      step: 1,
      title: "Company Registration",
      description: "Complete KYC verification with CIN, GST, and ROC documentation",
      icon: Building
    },
    {
      step: 2,
      title: "Browse Credits",
      description: "Explore available carbon credits from certified restoration projects",
      icon: Leaf
    },
    {
      step: 3,
      title: "Secure Purchase",
      description: "Buy credits through secure payment gateway with blockchain verification",
      icon: Shield
    },
    {
      step: 4,
      title: "Track & Retire",
      description: "Monitor your holdings and retire credits with automated certification",
      icon: Award
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      
      {/* Features Section */}
      <section className="py-20 bg-muted/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary-light text-white">
              Trusted Platform
            </Badge>
            <h2 className="text-section font-bold mb-6">
              India's Most Trusted Carbon Credit Marketplace
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience seamless, secure, and transparent carbon credit trading 
              backed by government oversight and blockchain technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center hover:shadow-card transition-all bg-white/70 backdrop-blur-sm border-white/20">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-section font-bold mb-6">
              Simple 4-Step Process
            </h2>
            <p className="text-xl text-muted-foreground">
              Get started with carbon credit trading in just four simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processes.map((process, index) => {
              const Icon = process.icon;
              return (
                <div key={index} className="relative">
                  <Card className="h-full hover:shadow-elevated transition-all bg-white/80 backdrop-blur-sm border-white/30">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <Badge variant="secondary" className="w-8 h-8 rounded-full p-0 flex items-center justify-center mx-auto mb-3">
                        {process.step}
                      </Badge>
                      <CardTitle className="text-lg">{process.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-muted-foreground">{process.description}</p>
                    </CardContent>
                  </Card>
                  {index < processes.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <ArrowRight className="w-6 h-6 text-muted-foreground" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-section font-bold text-white mb-6">
            Ready to Make an Impact?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Join India's leading companies in supporting environmental restoration 
            through verified carbon credit purchases.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/onboarding">
              <Button variant="trust" size="xl">
                Register Your Company
              </Button>
            </Link>
            <Link to="/marketplace">
              <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10">
                Browse Credits
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/80 backdrop-blur-sm border-t border-border/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <CheckCircle className="w-6 h-6 text-success" />
              <span className="text-lg font-semibold">Government of India Initiative</span>
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <p className="text-muted-foreground">
              © 2024 Carbon Credit Marketplace. All rights reserved. 
              NCCR Certified Platform for Environmental Conservation.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import CreditCard from "@/components/marketplace/CreditCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  IndianRupee, 
  TreePine,
  SlidersHorizontal,
  Grid3X3,
  Map as MapIcon
} from "lucide-react";
import { toast } from "sonner";
import mapImage from "@/assets/map-bg.jpg";

const Marketplace = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [filters, setFilters] = useState({
    location: '',
    species: '',
    minPrice: '',
    maxPrice: '',
    vintage: '',
  });

  // Mock data for carbon credit projects
  const mockProjects = [
    {
      id: "cc-001",
      name: "Sundarbans Mangrove Restoration",
      location: "West Bengal, India",
      species: "Red Mangrove (Rhizophora mangle)",
      vintage: 2024,
      availableCredits: 15420,
      pricePerCredit: 450,
      landHash: "0x1a2b3c4d5e6f",
      certificationId: "NCCR-2024-001",
      projectImage: "/api/placeholder/400/300",
      verificationDate: "Jan 2024"
    },
    {
      id: "cc-002",
      name: "Kerala Coastal Conservation",
      location: "Kerala, India",
      species: "Black Mangrove (Avicennia germinans)",
      vintage: 2024,
      availableCredits: 8750,
      pricePerCredit: 520,
      landHash: "0x2b3c4d5e6f7g",
      certificationId: "NCCR-2024-002",
      projectImage: "/api/placeholder/400/300",
      verificationDate: "Feb 2024"
    },
    {
      id: "cc-003",
      name: "Odisha Deltaic Restoration",
      location: "Odisha, India",
      species: "White Mangrove (Laguncularia racemosa)",
      vintage: 2023,
      availableCredits: 22100,
      pricePerCredit: 380,
      landHash: "0x3c4d5e6f7g8h",
      certificationId: "NCCR-2023-015",
      projectImage: "/api/placeholder/400/300",
      verificationDate: "Dec 2023"
    },
    {
      id: "cc-004",
      name: "Tamil Nadu Marine Conservation",
      location: "Tamil Nadu, India",
      species: "Red Mangrove (Rhizophora mangle)",
      vintage: 2024,
      availableCredits: 12850,
      pricePerCredit: 470,
      landHash: "0x4d5e6f7g8h9i",
      certificationId: "NCCR-2024-003",
      projectImage: "/api/placeholder/400/300",
      verificationDate: "Mar 2024"
    },
    {
      id: "cc-005",
      name: "Andaman Islands Ecosystem Restoration",
      location: "Andaman & Nicobar, India",
      species: "Black Mangrove (Avicennia germinans)",
      vintage: 2023,
      availableCredits: 6420,
      pricePerCredit: 550,
      landHash: "0x5e6f7g8h9i0j",
      certificationId: "NCCR-2023-028",
      projectImage: "/api/placeholder/400/300",
      verificationDate: "Nov 2023"
    },
    {
      id: "cc-006",
      name: "Gujarat Coastal Protection Project",
      location: "Gujarat, India",
      species: "White Mangrove (Laguncularia racemosa)",
      vintage: 2024,
      availableCredits: 18200,
      pricePerCredit: 410,
      landHash: "0x6f7g8h9i0j1k",
      certificationId: "NCCR-2024-004",
      projectImage: "/api/placeholder/400/300",
      verificationDate: "Apr 2024"
    }
  ];

  const [filteredProjects, setFilteredProjects] = useState(mockProjects);

  const handlePurchase = (projectId: string) => {
    const project = mockProjects.find(p => p.id === projectId);
    toast.success(
      `Initiating purchase for ${project?.name}. Please complete KYC verification first.`,
      {
        action: {
          label: "Register",
          onClick: () => window.location.href = "/onboarding"
        }
      }
    );
  };

  const totalCredits = filteredProjects.reduce((sum, project) => sum + project.availableCredits, 0);
  const avgPrice = filteredProjects.reduce((sum, project) => sum + project.pricePerCredit, 0) / filteredProjects.length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <div className="bg-gradient-hero text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Carbon Credit Marketplace</h1>
            <p className="text-xl text-gray-200 mb-6">
              Browse and purchase NCCR-certified carbon credits from verified restoration projects
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <TreePine className="w-4 h-4" />
                <span>{totalCredits.toLocaleString()} Credits Available</span>
              </div>
              <div className="flex items-center space-x-2">
                <IndianRupee className="w-4 h-4" />
                <span>Avg. ₹{Math.round(avgPrice)} per Credit</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>{filteredProjects.length} Active Projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <SlidersHorizontal className="w-5 h-5" />
                  <span>Filters</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="search">Search Projects</Label>
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Search by name or location"
                      className="pl-9"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="State, India"
                    value={filters.location}
                    onChange={(e) => setFilters(prev => ({...prev, location: e.target.value}))}
                  />
                </div>

                <div>
                  <Label htmlFor="species">Mangrove Species</Label>
                  <Input
                    id="species"
                    placeholder="e.g. Red Mangrove"
                    value={filters.species}
                    onChange={(e) => setFilters(prev => ({...prev, species: e.target.value}))}
                  />
                </div>

                <div>
                  <Label htmlFor="vintage">Vintage Year</Label>
                  <Input
                    id="vintage"
                    placeholder="e.g. 2024"
                    value={filters.vintage}
                    onChange={(e) => setFilters(prev => ({...prev, vintage: e.target.value}))}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="minPrice">Min Price (₹)</Label>
                    <Input
                      id="minPrice"
                      placeholder="300"
                      value={filters.minPrice}
                      onChange={(e) => setFilters(prev => ({...prev, minPrice: e.target.value}))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="maxPrice">Max Price (₹)</Label>
                    <Input
                      id="maxPrice"
                      placeholder="600"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters(prev => ({...prev, maxPrice: e.target.value}))}
                    />
                  </div>
                </div>

                <Button variant="government" className="w-full">
                  <Filter className="w-4 h-4 mr-2" />
                  Apply Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* View Toggle */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-4">
                <h2 className="text-2xl font-bold">Available Credits</h2>
                <Badge variant="secondary">
                  {filteredProjects.length} Projects
                </Badge>
              </div>
              <div className="flex items-center space-x-2 border border-border rounded-lg p-1">
                <Button
                  variant={viewMode === 'grid' ? 'government' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'map' ? 'government' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('map')}
                >
                  <MapIcon className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Content */}
            {viewMode === 'grid' ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <CreditCard
                    key={project.id}
                    project={project}
                    onPurchase={handlePurchase}
                  />
                ))}
              </div>
            ) : (
              <div className="relative">
                <Card className="overflow-hidden">
                  <div 
                    className="h-96 bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${mapImage})` }}
                  >
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="text-center text-white">
                        <MapIcon className="w-16 h-16 mx-auto mb-4 text-white/80" />
                        <h3 className="text-xl font-semibold mb-2">Interactive Map View</h3>
                        <p className="text-white/80 mb-4">
                          Explore carbon credit projects geographically
                        </p>
                        <Badge className="bg-primary text-white">
                          Map integration would require Mapbox API
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Card>
                
                {/* Project List Below Map */}
                <div className="mt-6 space-y-4">
                  {filteredProjects.map((project) => (
                    <Card key={project.id} className="p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold">{project.name}</h3>
                          <p className="text-sm text-muted-foreground flex items-center space-x-4">
                            <span className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {project.location}
                            </span>
                            <span className="flex items-center">
                              <TreePine className="w-3 h-3 mr-1" />
                              {project.availableCredits.toLocaleString()} credits
                            </span>
                            <span className="flex items-center">
                              <IndianRupee className="w-3 h-3 mr-1" />
                              ₹{project.pricePerCredit}
                            </span>
                          </p>
                        </div>
                        <Button 
                          variant="government"
                          onClick={() => handlePurchase(project.id)}
                        >
                          Purchase
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
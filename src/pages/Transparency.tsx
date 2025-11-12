import Navbar from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/enhanced-button";
import { 
  Globe, 
  Award, 
  TrendingUp, 
  Users, 
  Leaf,
  Download,
  ExternalLink,
  Trophy,
  Building,
  Calendar,
  IndianRupee,
  BarChart3,
  FileText
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import nccrBadge from "@/assets/nccr-badge.png";
import mapImage from "@/assets/map-bg.jpg";

const Transparency = () => {
  // Mock data for transparency metrics
  const globalStats = {
    totalCreditsIssued: 2847923,
    totalCreditsRetired: 1256894,
    totalAreaRestored: 15420, // hectares
    activeProjects: 347,
    registeredCompanies: 89,
    avgCreditPrice: 440
  };

  // Mock leaderboard data
  const topCompanies = [
    { rank: 1, name: "Reliance Industries Ltd.", creditsRetired: 145200, sector: "Energy" },
    { rank: 2, name: "Tata Steel Ltd.", creditsRetired: 98500, sector: "Steel" },
    { rank: 3, name: "ONGC Ltd.", creditsRetired: 87400, sector: "Oil & Gas" },
    { rank: 4, name: "Adani Group", creditsRetired: 76300, sector: "Infrastructure" },
    { rank: 5, name: "Mahindra & Mahindra", creditsRetired: 65200, sector: "Automotive" },
    { rank: 6, name: "Wipro Ltd.", creditsRetired: 54100, sector: "IT Services" },
    { rank: 7, name: "Bajaj Finserv", creditsRetired: 43800, sector: "Financial Services" },
    { rank: 8, name: "Godrej Industries", creditsRetired: 38700, sector: "Consumer Goods" },
    { rank: 9, name: "L&T Ltd.", creditsRetired: 32500, sector: "Engineering" },
    { rank: 10, name: "Asian Paints", creditsRetired: 28900, sector: "Chemicals" }
  ];

  // Mock monthly activity data
  const monthlyActivity = [
    { month: 'Jan', issued: 245000, retired: 89000 },
    { month: 'Feb', issued: 189000, retired: 156000 },
    { month: 'Mar', issued: 267000, retired: 134000 },
    { month: 'Apr', issued: 298000, retired: 187000 },
    { month: 'May', issued: 223000, retired: 145000 },
    { month: 'Jun', issued: 256000, retired: 198000 },
    { month: 'Jul', issued: 334000, retired: 167000 },
    { month: 'Aug', issued: 289000, retired: 203000 },
    { month: 'Sep', issued: 312000, retired: 234000 }
  ];

  // Mock project distribution data  
  const projectsByState = [
    { state: 'West Bengal', projects: 45, area: 3200 },
    { state: 'Kerala', projects: 38, area: 2800 },
    { state: 'Odisha', projects: 42, area: 2950 },
    { state: 'Tamil Nadu', projects: 35, area: 2400 },
    { state: 'Gujarat', projects: 29, area: 1980 },
    { state: 'Andaman & Nicobar', projects: 15, area: 890 },
    { state: 'Karnataka', projects: 22, area: 1520 },
    { state: 'Maharashtra', projects: 18, area: 1200 }
  ];

  const currentWeekRetired = 12450;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <img src={nccrBadge} alt="NCCR Certified" className="w-20 h-20 mx-auto mb-6" />
            <h1 className="text-4xl font-bold mb-4">Transparency Report</h1>
            <p className="text-xl text-gray-200 mb-8">
              Real-time insights into India's carbon credit marketplace and environmental impact
            </p>
            
            {/* Live Ticker */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <TrendingUp className="w-5 h-5 text-accent-light" />
                <span className="text-lg font-semibold">This Week's Impact</span>
              </div>
              <div className="text-3xl font-bold text-accent-light">
                {currentWeekRetired.toLocaleString()} credits retired
              </div>
              <div className="text-sm text-gray-300 mt-1">
                Contributing to carbon neutrality goals across India
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Global Statistics */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Platform Statistics</h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive overview of our marketplace impact and activity
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-6 h-6 text-success" />
                </div>
                <div className="text-3xl font-bold mb-2">{globalStats.totalCreditsIssued.toLocaleString()}</div>
                <div className="text-muted-foreground">Total Credits Issued</div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <div className="text-3xl font-bold mb-2">{globalStats.totalCreditsRetired.toLocaleString()}</div>
                <div className="text-muted-foreground">Credits Retired</div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold mb-2">{globalStats.totalAreaRestored.toLocaleString()}</div>
                <div className="text-muted-foreground">Hectares Restored</div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-secondary" />
                </div>
                <div className="text-3xl font-bold mb-2">{globalStats.activeProjects}</div>
                <div className="text-muted-foreground">Active Projects</div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Building className="w-6 h-6 text-warning" />
                </div>
                <div className="text-3xl font-bold mb-2">{globalStats.registeredCompanies}</div>
                <div className="text-muted-foreground">Registered Companies</div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <IndianRupee className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold mb-2">₹{globalStats.avgCreditPrice}</div>
                <div className="text-muted-foreground">Avg. Credit Price</div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Charts Section */}
        <section className="mb-12">
          <div className="grid lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Monthly Activity Trends</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyActivity}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [value.toLocaleString(), name === 'issued' ? 'Credits Issued' : 'Credits Retired']} />
                    <Line type="monotone" dataKey="issued" stroke="#22c55e" strokeWidth={2} name="issued" />
                    <Line type="monotone" dataKey="retired" stroke="#3b82f6" strokeWidth={2} name="retired" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="w-5 h-5" />
                  <span>Projects by State</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={projectsByState}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="state" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="projects" fill="#22c55e" name="Active Projects" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Leaderboard Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="w-6 h-6 text-accent" />
                <span>Corporate Climate Leaders</span>
              </CardTitle>
              <p className="text-muted-foreground mt-2">
                Top companies contributing to carbon neutrality through credit retirement
              </p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2">Rank</th>
                      <th className="text-left py-3">Company Name</th>
                      <th className="text-left py-3">Sector</th>
                      <th className="text-right py-3">Credits Retired</th>
                      <th className="text-right py-3">Environmental Impact</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topCompanies.map((company) => (
                      <tr key={company.rank} className="border-b hover:bg-muted/50">
                        <td className="py-4 px-2">
                          <div className="flex items-center space-x-2">
                            {company.rank <= 3 ? (
                              <Trophy className={`w-5 h-5 ${
                                company.rank === 1 ? 'text-yellow-500' : 
                                company.rank === 2 ? 'text-gray-400' : 'text-amber-600'
                              }`} />
                            ) : (
                              <div className="w-5 h-5 flex items-center justify-center text-sm font-bold text-muted-foreground">
                                {company.rank}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-4 font-medium">{company.name}</td>
                        <td className="py-4">
                          <Badge variant="secondary">{company.sector}</Badge>
                        </td>
                        <td className="py-4 text-right font-mono">
                          {company.creditsRetired.toLocaleString()}
                        </td>
                        <td className="py-4 text-right text-success font-medium">
                          {Math.round(company.creditsRetired * 0.75).toLocaleString()} tons CO₂
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Map and Geographic Distribution */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="w-6 h-6" />
                <span>Geographic Distribution</span>
              </CardTitle>
              <p className="text-muted-foreground mt-2">
                Restoration projects across India's coastal regions
              </p>
            </CardHeader>
            <CardContent>
              <div 
                className="h-96 bg-cover bg-center rounded-lg relative mb-6"
                style={{ backgroundImage: `url(${mapImage})` }}
              >
                <div className="absolute inset-0 bg-black/20 rounded-lg flex items-center justify-center">
                  <div className="text-center text-white">
                    <Globe className="w-16 h-16 mx-auto mb-4 text-white/80" />
                    <h3 className="text-xl font-semibold mb-2">Interactive Project Map</h3>
                    <p className="text-white/80 mb-4">
                      Explore mangrove restoration projects across India's coastline
                    </p>
                    <Badge className="bg-primary text-white">
                      {globalStats.activeProjects} Active Projects
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {projectsByState.slice(0, 4).map((state, index) => (
                  <div key={index} className="bg-muted rounded-lg p-4 text-center">
                    <div className="font-semibold">{state.state}</div>
                    <div className="text-sm text-muted-foreground">
                      {state.projects} projects • {state.area} hectares
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Data Export Section */}
        <section>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Download className="w-6 h-6" />
                <span>Download Reports</span>
              </CardTitle>
              <p className="text-muted-foreground mt-2">
                Access detailed reports and data for research and compliance purposes
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                  <Download className="w-6 h-6" />
                  <div className="text-center">
                    <div className="font-medium">Monthly Report</div>
                    <div className="text-xs text-muted-foreground">Detailed monthly statistics</div>
                  </div>
                </Button>

                <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                  <FileText className="w-6 h-6" />
                  <div className="text-center">
                    <div className="font-medium">Project Database</div>
                    <div className="text-xs text-muted-foreground">Complete project information</div>
                  </div>
                </Button>

                <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                  <ExternalLink className="w-6 h-6" />
                  <div className="text-center">
                    <div className="font-medium">API Access</div>
                    <div className="text-xs text-muted-foreground">Real-time data integration</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Transparency;
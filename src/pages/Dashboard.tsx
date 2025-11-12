import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Leaf, 
  Award, 
  Download, 
  ExternalLink, 
  TrendingUp,
  Calendar,
  IndianRupee,
  FileText,
  ShieldCheck,
  BarChart3
} from "lucide-react";
import { toast } from "sonner";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const [selectedCredits, setSelectedCredits] = useState<string[]>([]);

  // Mock user data
  const userHoldings = {
    totalCredits: 25850,
    activeCredits: 18400,
    retiredCredits: 7450,
    totalInvested: 11256750,
    portfolioValue: 11845620
  };

  // Mock holdings data
  const holdings = [
    {
      id: "cc-001",
      projectName: "Sundarbans Mangrove Restoration",
      credits: 5420,
      purchasePrice: 450,
      currentPrice: 470,
      purchaseDate: "2024-01-15",
      status: "Active",
      location: "West Bengal"
    },
    {
      id: "cc-002", 
      projectName: "Kerala Coastal Conservation",
      credits: 3200,
      purchasePrice: 520,
      currentPrice: 535,
      purchaseDate: "2024-02-20",
      status: "Active",
      location: "Kerala"
    },
    {
      id: "cc-003",
      projectName: "Odisha Deltaic Restoration",
      credits: 9780,
      purchasePrice: 380,
      currentPrice: 395,
      purchaseDate: "2024-01-08",
      status: "Active", 
      location: "Odisha"
    },
    {
      id: "cc-004",
      projectName: "Tamil Nadu Marine Conservation",
      credits: 4200,
      purchasePrice: 470,
      currentPrice: 480,
      purchaseDate: "2024-03-12",
      status: "Retired",
      retiredDate: "2024-09-15",
      location: "Tamil Nadu"
    },
    {
      id: "cc-005",
      projectName: "Gujarat Coastal Protection",
      credits: 3250,
      purchasePrice: 410,
      currentPrice: 420,
      purchaseDate: "2024-04-05",
      status: "Retired",
      retiredDate: "2024-08-22",
      location: "Gujarat"
    }
  ];

  // Mock chart data
  const monthlyData = [
    { month: 'Jan', bought: 5420, retired: 0 },
    { month: 'Feb', bought: 3200, retired: 0 },
    { month: 'Mar', bought: 4200, retired: 0 },
    { month: 'Apr', bought: 3250, retired: 0 },
    { month: 'May', bought: 0, retired: 0 },
    { month: 'Jun', bought: 0, retired: 0 },
    { month: 'Jul', bought: 0, retired: 0 },
    { month: 'Aug', bought: 0, retired: 3250 },
    { month: 'Sep', bought: 0, retired: 4200 }
  ];

  const portfolioData = [
    { name: 'Active Credits', value: userHoldings.activeCredits, color: '#22c55e' },
    { name: 'Retired Credits', value: userHoldings.retiredCredits, color: '#3b82f6' }
  ];

  const handleRetireCredits = () => {
    if (selectedCredits.length === 0) {
      toast.error("Please select credits to retire");
      return;
    }
    
    toast.success(`Retiring ${selectedCredits.length} credit lots. Retirement certificate will be generated.`, {
      action: {
        label: "Download Certificate",
        onClick: () => toast.info("Certificate downloaded successfully")
      }
    });
    setSelectedCredits([]);
  };

  const handleDownloadCertificate = (holdingId: string) => {
    toast.success("Retirement certificate downloaded successfully");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <div className="bg-gradient-hero text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-4xl font-bold mb-2">Company Dashboard</h1>
              <p className="text-xl text-gray-200">Acme Corporation Pvt. Ltd.</p>
              <div className="flex items-center space-x-2 mt-2">
                <Badge className="bg-success text-white">
                  <ShieldCheck className="w-3 h-3 mr-1" />
                  KYC Verified
                </Badge>
                <Badge variant="outline" className="border-white/30 text-white">
                  CIN: U12345KA2020PTC123456
                </Badge>
              </div>
            </div>
            <div className="mt-4 md:mt-0 grid grid-cols-2 gap-4 text-center">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold">{userHoldings.totalCredits.toLocaleString()}</div>
                <div className="text-sm text-gray-200">Total Credits</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold">₹{(userHoldings.portfolioValue / 100000).toFixed(1)}L</div>
                <div className="text-sm text-gray-200">Portfolio Value</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Credits</p>
                  <p className="text-2xl font-bold">{userHoldings.activeCredits.toLocaleString()}</p>
                </div>
                <Leaf className="w-8 h-8 text-success" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Retired Credits</p>
                  <p className="text-2xl font-bold">{userHoldings.retiredCredits.toLocaleString()}</p>
                </div>
                <Award className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Invested</p>
                  <p className="text-2xl font-bold">₹{(userHoldings.totalInvested / 100000).toFixed(1)}L</p>
                </div>
                <IndianRupee className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Unrealized Gain</p>
                  <p className="text-2xl font-bold text-success">+₹{((userHoldings.portfolioValue - userHoldings.totalInvested) / 100000).toFixed(1)}L</p>
                </div>
                <TrendingUp className="w-8 h-8 text-success" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="holdings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="holdings">Holdings</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="retirement">Retire Credits</TabsTrigger>
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
          </TabsList>

          <TabsContent value="holdings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Credit Holdings</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3">Project</th>
                        <th className="text-left py-3">Location</th>
                        <th className="text-right py-3">Credits</th>
                        <th className="text-right py-3">Avg. Price</th>
                        <th className="text-right py-3">Current Price</th>
                        <th className="text-right py-3">Value</th>
                        <th className="text-left py-3">Status</th>
                        <th className="text-left py-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {holdings.map((holding) => (
                        <tr key={holding.id} className="border-b hover:bg-muted/50">
                          <td className="py-4">
                            <div>
                              <div className="font-medium">{holding.projectName}</div>
                              <div className="text-xs text-muted-foreground">ID: {holding.id}</div>
                            </div>
                          </td>
                          <td className="py-4 text-sm">{holding.location}</td>
                          <td className="py-4 text-right font-mono">{holding.credits.toLocaleString()}</td>
                          <td className="py-4 text-right">₹{holding.purchasePrice}</td>
                          <td className="py-4 text-right">₹{holding.currentPrice}</td>
                          <td className="py-4 text-right font-medium">
                            ₹{(holding.credits * holding.currentPrice).toLocaleString()}
                          </td>
                          <td className="py-4">
                            <Badge variant={holding.status === 'Active' ? 'secondary' : 'outline'}>
                              {holding.status}
                            </Badge>
                          </td>
                          <td className="py-4">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => window.open(`https://mumbai.polygonscan.com/tx/0x${Math.random().toString(16).substr(2, 40)}`, '_blank')}
                            >
                              <ExternalLink className="w-3 h-3 mr-1" />
                              View
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="bought" stroke="#22c55e" strokeWidth={2} name="Credits Bought" />
                      <Line type="monotone" dataKey="retired" stroke="#3b82f6" strokeWidth={2} name="Credits Retired" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Portfolio Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={portfolioData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {portfolioData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center space-x-6 mt-4">
                    {portfolioData.map((entry, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                        <span className="text-sm">{entry.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="retirement" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5" />
                  <span>Retire Carbon Credits</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <p className="text-muted-foreground mb-4">
                    Select credits to retire. Retired credits cannot be traded but contribute to your company's carbon neutrality goals.
                  </p>
                  <div className="space-y-3">
                    {holdings.filter(h => h.status === 'Active').map((holding) => (
                      <div key={holding.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            checked={selectedCredits.includes(holding.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedCredits(prev => [...prev, holding.id]);
                              } else {
                                setSelectedCredits(prev => prev.filter(id => id !== holding.id));
                              }
                            }}
                            className="rounded"
                          />
                          <div>
                            <div className="font-medium">{holding.projectName}</div>
                            <div className="text-sm text-muted-foreground">{holding.credits.toLocaleString()} credits</div>
                          </div>
                        </div>
                        <Badge variant="secondary">{holding.location}</Badge>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Button 
                      variant="government" 
                      onClick={handleRetireCredits}
                      disabled={selectedCredits.length === 0}
                    >
                      <Award className="w-4 h-4 mr-2" />
                      Retire Selected Credits
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certificates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>Retirement Certificates</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {holdings.filter(h => h.status === 'Retired').map((holding) => (
                    <div key={holding.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <div className="font-medium">{holding.projectName}</div>
                        <div className="text-sm text-muted-foreground">
                          {holding.credits.toLocaleString()} credits retired on {holding.retiredDate}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-success border-success">
                          <Award className="w-3 h-3 mr-1" />
                          Retired
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownloadCertificate(holding.id)}
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Certificate
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
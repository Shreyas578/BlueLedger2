import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Calendar, 
  Leaf, 
  ShieldCheck, 
  ExternalLink,
  TreePine,
  Award,
  IndianRupee
} from "lucide-react";
import nccrBadge from "@/assets/nccr-badge.png";

interface CreditCardProps {
  project: {
    id: string;
    name: string;
    location: string;
    species: string;
    vintage: number;
    availableCredits: number;
    pricePerCredit: number;
    landHash: string;
    certificationId: string;
    projectImage: string;
    verificationDate: string;
  };
  onPurchase: (projectId: string) => void;
}

const CreditCard = ({ project, onPurchase }: CreditCardProps) => {
  const totalValue = (project.availableCredits * project.pricePerCredit).toLocaleString();
  const mockPolygonTx = "0x" + Math.random().toString(16).substr(2, 40);

  return (
    <Card className="hover:shadow-elevated transition-shadow duration-300 group">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-2">
            <img src={nccrBadge} alt="NCCR Certified" className="w-6 h-6" />
            <Badge variant="secondary" className="bg-success-light text-success">
              <ShieldCheck className="w-3 h-3 mr-1" />
              NCCR Certified
            </Badge>
          </div>
          <Badge variant="outline" className="text-xs">
            ID: {project.certificationId}
          </Badge>
        </div>
        <CardTitle className="text-lg group-hover:text-primary transition-colors">
          {project.name}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {/* Project Details */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span>{project.location}</span>
            </div>
            <div className="flex items-center space-x-2">
              <TreePine className="w-4 h-4 text-muted-foreground" />
              <span>{project.species}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span>Vintage {project.vintage}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-muted-foreground" />
              <span>{project.verificationDate}</span>
            </div>
          </div>

          {/* Credits and Pricing */}
          <div className="bg-muted rounded-lg p-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Available Credits</div>
                <div className="flex items-center space-x-1">
                  <Leaf className="w-4 h-4 text-success" />
                  <span className="font-semibold">{project.availableCredits.toLocaleString()}</span>
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Price per Credit</div>
                <div className="flex items-center space-x-1">
                  <IndianRupee className="w-4 h-4 text-accent" />
                  <span className="font-semibold">{project.pricePerCredit}</span>
                </div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total Value</span>
                <span className="font-bold text-primary flex items-center">
                  <IndianRupee className="w-4 h-4 mr-1" />
                  {totalValue}
                </span>
              </div>
            </div>
          </div>

          {/* Blockchain Info */}
          <div className="flex items-center justify-between text-xs">
            <div className="text-muted-foreground">
              LandHash: <code className="bg-muted px-1 rounded">{project.landHash}</code>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto p-1 text-xs"
              onClick={() => window.open(`https://mumbai.polygonscan.com/tx/${mockPolygonTx}`, '_blank')}
            >
              <ExternalLink className="w-3 h-3 mr-1" />
              View on Chain
            </Button>
          </div>

          {/* Action Button */}
          <Button 
            variant="government" 
            className="w-full"
            onClick={() => onPurchase(project.id)}
          >
            Purchase Credits
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CreditCard;
import { useGovernment } from "@/hooks/useGovernmentStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CompanyOverview = () => {
  const { creditRequests, certificates } = useGovernment();
  const totalRequested = creditRequests.reduce((a, c) => a + c.amount, 0);
  const totalIssued = certificates.reduce((a, c) => a + c.amount, 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader><CardTitle>Total Requests</CardTitle></CardHeader>
        <CardContent><div className="text-2xl font-bold">{creditRequests.length}</div></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Requested CC</CardTitle></CardHeader>
        <CardContent><div className="text-2xl font-bold">{totalRequested.toLocaleString()}</div></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Certificates</CardTitle></CardHeader>
        <CardContent><div className="text-2xl font-bold">{certificates.length}</div></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Issued CC</CardTitle></CardHeader>
        <CardContent><div className="text-2xl font-bold">{totalIssued.toLocaleString()}</div></CardContent>
      </Card>
    </div>
  );
};

export default CompanyOverview;



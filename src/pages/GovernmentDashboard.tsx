import { useMemo, useState } from "react";
import { useGovernment } from "@/hooks/useGovernmentStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { generateGovernmentDocs } from "@/lib/api";

const StatCard: React.FC<{ title: string; value: string | number; accent?: string }> = ({ title, value, accent }) => (
  <Card className={accent ? accent : ""}>
    <CardHeader>
      <CardTitle className="text-sm text-muted-foreground">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

const GovernmentDashboard = () => {
  const {
    governmentBalance,
    governmentSpent,
    creditRequests,
    certificates,
    approveRequest,
    rejectRequest,
    markPaid,
    issueCertificate,
    resetDemoData,
  } = useGovernment();

  const [filter, setFilter] = useState("");

  const filteredRequests = useMemo(() => {
    return creditRequests.filter((r) =>
      [r.companyName, r.contactEmail, r.status].some((f) => f.toLowerCase().includes(filter.toLowerCase()))
    );
  }, [creditRequests, filter]);

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Government Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={resetDemoData}>Reset Demo Data</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="CC Available" value={governmentBalance.toLocaleString()} />
        <StatCard title="CC Spent" value={governmentSpent.toLocaleString()} />
        <StatCard title="Requests" value={creditRequests.length} />
        <StatCard title="Certificates Issued" value={certificates.length} />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Credit Requests</CardTitle>
            <Input
              placeholder="Search by company, email, status"
              className="w-72"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.companyName}</TableCell>
                  <TableCell>{r.contactEmail}</TableCell>
                  <TableCell>{r.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={r.status === "approved" ? "default" : r.status === "rejected" ? "destructive" : "secondary"}>
                      {r.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    {r.status === "pending" && (
                      <>
                        <Button size="sm" onClick={() => approveRequest(r.id)}>Approve</Button>
                        <Button size="sm" variant="destructive" onClick={() => rejectRequest(r.id)}>Reject</Button>
                      </>
                    )}
                    {r.status === "approved" && (
                      <Button size="sm" variant="outline" onClick={() => markPaid(r.id)}>Mark Paid & Deduct</Button>
                    )}
                    {r.status === "paid" && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={async () => {
                          const res = await generateGovernmentDocs({ companyName: r.companyName, amount: r.amount, requestId: r.id });
                          issueCertificate(r.id, res.certificateUrl, res.documentUrl);
                        }}
                      >
                        Issue Certificate
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Certificates</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Issued At</TableHead>
                <TableHead className="text-right">Downloads</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {certificates.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.companyName}</TableCell>
                  <TableCell>{c.amount.toLocaleString()}</TableCell>
                  <TableCell>{new Date(c.issuedAt).toLocaleString()}</TableCell>
                  <TableCell className="text-right space-x-2">
                    {c.certificateUrl && (
                      <a href={c.certificateUrl} target="_blank" rel="noreferrer">
                        <Button size="sm" variant="outline">Certificate</Button>
                      </a>
                    )}
                    {c.documentUrl && (
                      <a href={c.documentUrl} target="_blank" rel="noreferrer">
                        <Button size="sm" variant="secondary">Docs</Button>
                      </a>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default GovernmentDashboard;



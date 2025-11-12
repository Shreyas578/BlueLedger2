import { useMemo, useState } from "react";
import { useGovernment } from "@/hooks/useGovernmentStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { openRazorpayCheckout } from "@/lib/razorpay";

const CompanyRequests = () => {
  const { creditRequests, markPaid, certificates } = useGovernment();
  const [filter, setFilter] = useState("");
  const [inPaymentIds, setInPaymentIds] = useState<Set<string>>(new Set());

  const data = useMemo(() => {
    return creditRequests
      .filter((r) => [r.companyName, r.contactEmail, r.status].some((f) => f.toLowerCase().includes(filter.toLowerCase())))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [creditRequests, filter]);

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Requests</h1>
        <div className="flex gap-2">
          <Input placeholder="Search by email, status" className="w-64" value={filter} onChange={(e) => setFilter(e.target.value)} />
          <Link to="/request"><Button>New Request</Button></Link>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Requests</CardTitle>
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
              {data.map((r) => {
                const cert = certificates.find((c) => c.id === r.id);
                return (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.companyName}</TableCell>
                    <TableCell>{r.contactEmail}</TableCell>
                    <TableCell>{r.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={r.status === "approved" ? "default" : r.status === "rejected" ? "destructive" : "secondary"}>{r.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      {r.status === "approved" && (
                        <Button
                          size="sm"
                          onClick={async () => {
                            setInPaymentIds((prev) => new Set(prev).add(r.id));
                            await openRazorpayCheckout({
                              amountInPaise: r.amount * 100,
                              name: r.companyName,
                              description: `Carbon Credits: ${r.amount}`,
                              prefill: { email: r.contactEmail },
                              notes: { requestId: r.id },
                              onSuccess: () => markPaid(r.id),
                            });
                          }}
                        >
                          Pay Now
                        </Button>
                      )}
                      {r.status === "approved" && inPaymentIds.has(r.id) && (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => {
                            markPaid(r.id);
                            setInPaymentIds((prev) => {
                              const next = new Set(prev);
                              next.delete(r.id);
                              return next;
                            });
                          }}
                        >
                          Done
                        </Button>
                      )}
                      {r.status === "issued" && cert && (
                        <>
                          {cert.certificateUrl && (
                            <a href={cert.certificateUrl} target="_blank" rel="noreferrer"><Button size="sm" variant="outline">Certificate</Button></a>
                          )}
                          {cert.documentUrl && (
                            <a href={cert.documentUrl} target="_blank" rel="noreferrer"><Button size="sm" variant="secondary">Docs</Button></a>
                          )}
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default CompanyRequests;



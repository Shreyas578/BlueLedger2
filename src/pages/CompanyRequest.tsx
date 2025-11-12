import { useState } from "react";
import { useGovernment } from "@/hooks/useGovernmentStore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const CompanyRequest = () => {
  const { submitRequest } = useGovernment();
  const { toast } = useToast();
  const [companyName, setCompanyName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [amount, setAmount] = useState<number>(0);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !contactEmail || amount <= 0) {
      toast({ title: "Missing details", description: "Fill all fields with valid values." });
      return;
    }
    const req = submitRequest({ companyName, contactEmail, amount });
    toast({ title: "Request submitted", description: `Request ${req.id} sent to government.` });
    setCompanyName("");
    setContactEmail("");
    setAmount(0);
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle>Request Carbon Credits</CardTitle>
          <CardDescription>Submit a request to the Government for CC allocation.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={onSubmit}>
            <div>
              <label className="block text-sm mb-1">Company name</label>
              <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Acme Corp" />
            </div>
            <div>
              <label className="block text-sm mb-1">Contact email</label>
              <Input type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="ops@acme.com" />
            </div>
            <div>
              <label className="block text-sm mb-1">Amount (CC)</label>
              <Input type="number" value={amount} onChange={(e) => setAmount(parseInt(e.target.value || "0", 10))} />
            </div>
            <div className="flex justify-end">
              <Button type="submit">Submit request</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CompanyRequest;



import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  CertificateRecord,
  CreditRequest,
  DEFAULT_GOVERNMENT_BALANCE,
  LOCAL_STORAGE_KEYS,
} from "@/lib/config";

interface GovernmentState {
  governmentBalance: number;
  governmentSpent: number;
  creditRequests: CreditRequest[];
  certificates: CertificateRecord[];
}

interface GovernmentActions {
  submitRequest: (request: Omit<CreditRequest, "id" | "createdAt" | "status">) => CreditRequest;
  approveRequest: (requestId: string, notes?: string) => void;
  rejectRequest: (requestId: string, notes?: string) => void;
  markPaid: (requestId: string) => void;
  issueCertificate: (requestId: string, certificateUrl?: string, documentUrl?: string) => void;
  resetDemoData: () => void;
}

const GovernmentContext = createContext<(GovernmentState & GovernmentActions) | null>(null);

function persist<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

function readPersisted<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const GovernmentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [governmentBalance, setGovernmentBalance] = useState<number>(() =>
    readPersisted(LOCAL_STORAGE_KEYS.governmentBalance, DEFAULT_GOVERNMENT_BALANCE)
  );
  const [governmentSpent, setGovernmentSpent] = useState<number>(() =>
    readPersisted(LOCAL_STORAGE_KEYS.governmentSpent, 0)
  );
  const [creditRequests, setCreditRequests] = useState<CreditRequest[]>(() =>
    readPersisted(LOCAL_STORAGE_KEYS.creditRequests, [])
  );
  const [certificates, setCertificates] = useState<CertificateRecord[]>(() =>
    readPersisted(LOCAL_STORAGE_KEYS.certificates, [])
  );

  useEffect(() => persist(LOCAL_STORAGE_KEYS.governmentBalance, governmentBalance), [governmentBalance]);
  useEffect(() => persist(LOCAL_STORAGE_KEYS.governmentSpent, governmentSpent), [governmentSpent]);
  useEffect(() => persist(LOCAL_STORAGE_KEYS.creditRequests, creditRequests), [creditRequests]);
  useEffect(() => persist(LOCAL_STORAGE_KEYS.certificates, certificates), [certificates]);

  const actions: GovernmentActions = useMemo(() => ({
    submitRequest: (payload) => {
      const request: CreditRequest = {
        id: crypto.randomUUID(),
        companyName: payload.companyName,
        contactEmail: payload.contactEmail,
        amount: payload.amount,
        createdAt: new Date().toISOString(),
        status: "pending",
      };
      setCreditRequests((prev) => [request, ...prev]);
      return request;
    },

    approveRequest: (requestId, notes) => {
      setCreditRequests((prev) =>
        prev.map((r) => (r.id === requestId ? { ...r, status: "approved", notes } : r))
      );
    },

    rejectRequest: (requestId, notes) => {
      setCreditRequests((prev) =>
        prev.map((r) => (r.id === requestId ? { ...r, status: "rejected", notes } : r))
      );
    },

    markPaid: (requestId) => {
      const req = creditRequests.find((r) => r.id === requestId);
      if (!req || req.status !== "approved") return;
      // Deduct from available and add to spent
      setGovernmentBalance((b) => b - req.amount);
      setGovernmentSpent((s) => s + req.amount);
      setCreditRequests((prev) => prev.map((r) => (r.id === requestId ? { ...r, status: "paid" } : r)));
    },

    issueCertificate: (requestId, certificateUrl, documentUrl) => {
      const req = creditRequests.find((r) => r.id === requestId);
      if (!req) return;
      setCertificates((prev) => [
        {
          id: requestId,
          companyName: req.companyName,
          amount: req.amount,
          issuedAt: new Date().toISOString(),
          certificateUrl,
          documentUrl,
        },
        ...prev,
      ]);
      setCreditRequests((prev) => prev.map((r) => (r.id === requestId ? { ...r, status: "issued" } : r)));
    },

    resetDemoData: () => {
      setGovernmentBalance(DEFAULT_GOVERNMENT_BALANCE);
      setGovernmentSpent(0);
      setCreditRequests([]);
      setCertificates([]);
    },
  }), [creditRequests]);

  const value = { governmentBalance, governmentSpent, creditRequests, certificates, ...actions };
  return <GovernmentContext.Provider value={value}>{children}</GovernmentContext.Provider>;
};

export function useGovernment() {
  const ctx = useContext(GovernmentContext);
  if (!ctx) throw new Error("useGovernment must be used within GovernmentProvider");
  return ctx;
}



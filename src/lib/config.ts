export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export const DEFAULT_GOVERNMENT_BALANCE = 1_000_000; // default CC available if no backend

export const LOCAL_STORAGE_KEYS = {
  governmentBalance: "cvp_government_balance",
  governmentSpent: "cvp_government_spent",
  creditRequests: "cvp_credit_requests",
  certificates: "cvp_certificates",
} as const;

export const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_PpOinqLyVBHOcP";

export type CreditRequestStatus = "pending" | "approved" | "rejected" | "paid" | "issued";

export interface CreditRequest {
  id: string;
  companyName: string;
  contactEmail: string;
  amount: number; // requested CC amount
  createdAt: string; // ISO
  status: CreditRequestStatus;
  notes?: string;
}

export interface CertificateRecord {
  id: string; // request id
  companyName: string;
  amount: number;
  issuedAt: string; // ISO
  certificateUrl?: string;
  documentUrl?: string;
}



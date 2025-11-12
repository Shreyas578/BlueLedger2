import { RAZORPAY_KEY_ID } from "@/lib/config";

declare global {
  interface Window {
    Razorpay?: any;
  }
}

export async function loadRazorpay(): Promise<boolean> {
  if (window.Razorpay) return true;
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export type RazorpayOptions = {
  amountInPaise: number;
  name: string;
  description?: string;
  imageUrl?: string;
  prefill?: { name?: string; email?: string; contact?: string };
  notes?: Record<string, string>;
  onSuccess: (response: { razorpay_payment_id: string; razorpay_order_id?: string; razorpay_signature?: string }) => void;
  onFailure?: () => void;
};

export async function openRazorpayCheckout(options: RazorpayOptions) {
  const ok = await loadRazorpay();
  if (!ok || !window.Razorpay) throw new Error("Failed to load Razorpay");

  const rzp = new window.Razorpay({
    key: RAZORPAY_KEY_ID,
    amount: options.amountInPaise,
    currency: "INR",
    name: options.name,
    description: options.description,
    image: options.imageUrl,
    prefill: options.prefill,
    notes: options.notes,
    handler: options.onSuccess,
    theme: { color: "#0f766e" },
  });
  rzp.on("payment.failed", () => options.onFailure?.());
  rzp.open();
}



import { createContext, useContext, ReactNode } from 'react';

/**
 * PaymentContext — Payments are NOT yet enabled on this platform.
 * Everything is free. This context is a no-op stub.
 *
 * When payments are added in the future:
 * 1. Integrate Stripe/PayPal tokenization
 * 2. Replace this stub with real API calls to /api/payments/*
 * 3. Never store raw card numbers — use payment gateway tokens only
 */

export type SubscriptionPlan = 'free';

export interface PaymentContextType {
  currentPlan: SubscriptionPlan;
  isFree: true;
}

const PaymentContext = createContext<PaymentContextType>({
  currentPlan: 'free',
  isFree: true,
});

export function PaymentProvider({ children }: { children: ReactNode }) {
  return (
    <PaymentContext.Provider value={{ currentPlan: 'free', isFree: true }}>
      {children}
    </PaymentContext.Provider>
  );
}

export function usePayment() {
  return useContext(PaymentContext);
}

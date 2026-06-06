import { createContext, useContext, useState, ReactNode } from 'react';

export type SubscriptionPlan = 'free' | 'basic' | 'premium' | 'ultimate';

export interface Subscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  status: 'active' | 'cancelled' | 'expired';
  startDate: string;
  endDate: string;
  autoRenew: boolean;
  price: number;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal';
  last4?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

export interface PaymentContextType {
  subscription: Subscription | null;
  paymentMethods: PaymentMethod[];
  isLoading: boolean;
  error: string | null;
  subscribe: (plan: SubscriptionPlan, paymentMethodId: string) => Promise<void>;
  cancelSubscription: () => Promise<void>;
  addPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => Promise<void>;
  removePaymentMethod: (id: string) => Promise<void>;
  setDefaultPaymentMethod: (id: string) => Promise<void>;
  clearError: () => void;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

const PLANS = {
  free: { name: 'Free', price: 0, features: ['720p', '1 device', 'Ads'] },
  basic: { name: 'Basic', price: 4.99, features: ['1080p', '2 devices', 'No ads'] },
  premium: { name: 'Premium', price: 9.99, features: ['4K', '4 devices', 'No ads', 'Downloads'] },
  ultimate: { name: 'Ultimate', price: 14.99, features: ['4K', 'Unlimited devices', 'No ads', 'Downloads', 'Priority support'] },
};

export function PaymentProvider({ children }: { children: ReactNode }) {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subscribe = async (plan: SubscriptionPlan, paymentMethodId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/payments/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, paymentMethodId }),
      });

      if (!response.ok) throw new Error('Subscription failed');

      const data = await response.json();
      setSubscription(data.subscription);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Subscription failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const cancelSubscription = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/payments/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) throw new Error('Cancellation failed');

      setSubscription(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Cancellation failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const addPaymentMethod = async (method: Omit<PaymentMethod, 'id'>) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/payments/methods', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(method),
      });

      if (!response.ok) throw new Error('Failed to add payment method');

      const data = await response.json();
      setPaymentMethods((prev) => [...prev, data]);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to add payment method';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const removePaymentMethod = async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/payments/methods/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to remove payment method');

      setPaymentMethods((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to remove payment method';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const setDefaultPaymentMethod = async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/payments/methods/${id}/default`, {
        method: 'POST',
      });

      if (!response.ok) throw new Error('Failed to set default payment method');

      setPaymentMethods((prev) =>
        prev.map((m) => ({ ...m, isDefault: m.id === id }))
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to set default payment method';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);

  const value: PaymentContextType = {
    subscription,
    paymentMethods,
    isLoading,
    error,
    subscribe,
    cancelSubscription,
    addPaymentMethod,
    removePaymentMethod,
    setDefaultPaymentMethod,
    clearError,
  };

  return (
    <PaymentContext.Provider value={value}>
      {children}
    </PaymentContext.Provider>
  );
}

export function usePayment() {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error('usePayment must be used within PaymentProvider');
  }
  return context;
}

export { PLANS };

import { usePayment, PLANS } from '@/lib/payment/payment-context';

export function useSubscription() {
  const { subscription, subscribe, cancelSubscription } = usePayment();

  const currentPlan = subscription?.plan || 'free';
  const planDetails = PLANS[currentPlan as keyof typeof PLANS];
  const isActive = subscription?.status === 'active';
  const canUpgrade = currentPlan !== 'ultimate';
  const canDowngrade = currentPlan !== 'free';

  const upgradePlan = async (newPlan: string, paymentMethodId: string) => {
    if (newPlan === currentPlan) {
      throw new Error('Already on this plan');
    }
    await subscribe(newPlan as any, paymentMethodId);
  };

  const downgradePlan = async (newPlan: string, paymentMethodId: string) => {
    if (newPlan === currentPlan) {
      throw new Error('Already on this plan');
    }
    await subscribe(newPlan as any, paymentMethodId);
  };

  const cancel = async () => {
    await cancelSubscription();
  };

  return {
    currentPlan,
    planDetails,
    isActive,
    canUpgrade,
    canDowngrade,
    subscription,
    upgradePlan,
    downgradePlan,
    cancel,
  };
}

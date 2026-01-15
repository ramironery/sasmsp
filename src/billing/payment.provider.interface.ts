export interface CreateSubscriptionResult {
    subscriptionId: string;
    status: 'ACTIVE' | 'PAST_DUE' | 'CANCELED';
    validUntil: Date;
}

export interface PaymentProvider {
    createSubscription(tenantId: string, plan: 'FREE' | 'PRO'): Promise<CreateSubscriptionResult>;
    cancelSubscription(subscriptionId: string): Promise<boolean>;
}

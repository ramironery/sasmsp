import { Injectable } from '@nestjs/common';
import { PaymentProvider, CreateSubscriptionResult } from './payment.provider.interface';

@Injectable()
export class MockPaymentService implements PaymentProvider {
    async createSubscription(tenantId: string, plan: 'FREE' | 'PRO'): Promise<CreateSubscriptionResult> {
        // Simulate API latency
        await new Promise(resolve => setTimeout(resolve, 1000));

        const now = new Date();
        const nextMonth = new Date(now.setMonth(now.getMonth() + 1));

        return {
            subscriptionId: `sub_mock_${Date.now()}`,
            status: 'ACTIVE',
            validUntil: nextMonth,
        };
    }

    async cancelSubscription(subscriptionId: string): Promise<boolean> {
        await new Promise(resolve => setTimeout(resolve, 500));
        return true;
    }
}

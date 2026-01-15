import { Module } from '@nestjs/common';
import { BillingController } from './billing.controller';
import { MockPaymentService } from './mock.payment.service';

@Module({
    controllers: [BillingController],
    providers: [MockPaymentService],
})
export class BillingModule { }

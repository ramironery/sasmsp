import { Controller, Get, Post, Body, UseGuards, Request, BadRequestException } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
import { MockPaymentService } from './mock.payment.service';

@Controller('billing')
@UseGuards(JwtAuthGuard)
export class BillingController {
    constructor(
        private prisma: PrismaService,
        private paymentService: MockPaymentService
    ) { }

    @Get()
    async getStatus(@Request() req: any) {
        const subscription = await this.prisma.subscription.findUnique({
            where: { tenantId: req.user.tenantId }
        });

        if (!subscription) {
            return { plan: 'FREE', status: 'ACTIVE' }; // Default to Free
        }
        return subscription;
    }

    @Post('subscribe')
    async subscribe(@Request() req: any, @Body() body: { plan: 'FREE' | 'PRO' }) {
        if (!['FREE', 'PRO'].includes(body.plan)) {
            throw new BadRequestException('Invalid plan');
        }

        // Call Mock Payment Provider
        const result = await this.paymentService.createSubscription(req.user.tenantId, body.plan);

        // Upsert Subscription in DB
        return this.prisma.subscription.upsert({
            where: { tenantId: req.user.tenantId },
            update: {
                status: result.status,
                plan: body.plan,
                validUntil: result.validUntil,
            },
            create: {
                tenantId: req.user.tenantId,
                status: result.status,
                plan: body.plan,
                validUntil: result.validUntil,
            }
        });
    }
}

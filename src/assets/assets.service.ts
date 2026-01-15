import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAssetDto, UpdateAssetDto } from './dto/asset.dto';

@Injectable()
export class AssetsService {
    constructor(private prisma: PrismaService) { }

    async create(tenantId: string, dto: CreateAssetDto) {
        // Validate if Client belongs to Tenant
        const client = await this.prisma.client.findFirst({
            where: { id: dto.clientId, tenantId },
        });

        if (!client) {
            throw new NotFoundException('Client not found or does not belong to this tenant');
        }

        return this.prisma.asset.create({
            data: {
                ...dto,
                tenantId, // Force tenant isolation
            },
        });
    }

    async findAll(tenantId: string) {
        return this.prisma.asset.findMany({
            where: { tenantId },
            include: { client: true },
        });
    }

    async findOne(tenantId: string, id: string) {
        const asset = await this.prisma.asset.findFirst({
            where: { id, tenantId },
            include: { client: true },
        });

        if (!asset) throw new NotFoundException('Asset not found');
        return asset;
    }

    async update(tenantId: string, id: string, dto: UpdateAssetDto) {
        // Check existence first
        await this.findOne(tenantId, id);

        return this.prisma.asset.update({
            where: { id },
            data: dto,
        });
    }

    async remove(tenantId: string, id: string) {
        await this.findOne(tenantId, id);

        return this.prisma.asset.delete({
            where: { id },
        });
    }
}

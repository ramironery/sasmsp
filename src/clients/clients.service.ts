import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClientDto, UpdateClientDto } from './dto/client.dto';

@Injectable()
export class ClientsService {
    constructor(private prisma: PrismaService) { }

    async create(tenantId: string, dto: CreateClientDto) {
        return this.prisma.client.create({
            data: {
                ...dto,
                tenantId,
            },
        });
    }

    async findAll(tenantId: string) {
        return this.prisma.client.findMany({
            where: { tenantId },
            include: { _count: { select: { assets: true } } },
        });
    }

    async findOne(tenantId: string, id: string) {
        const client = await this.prisma.client.findFirst({
            where: { id, tenantId },
            include: { assets: true },
        });

        if (!client) throw new NotFoundException('Client not found');
        return client;
    }

    async update(tenantId: string, id: string, dto: UpdateClientDto) {
        await this.findOne(tenantId, id);
        return this.prisma.client.update({
            where: { id },
            data: dto,
        });
    }

    async remove(tenantId: string, id: string) {
        await this.findOne(tenantId, id);
        return this.prisma.client.delete({
            where: { id },
        });
    }
}

import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto, UpdateClientDto } from './dto/client.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('clients')
@UseGuards(JwtAuthGuard)
export class ClientsController {
    constructor(private readonly clientsService: ClientsService) { }

    @Post()
    create(@Request() req: any, @Body() dto: CreateClientDto) {
        return this.clientsService.create(req.user.tenantId, dto);
    }

    @Get()
    findAll(@Request() req: any) {
        return this.clientsService.findAll(req.user.tenantId);
    }

    @Get(':id')
    findOne(@Request() req: any, @Param('id') id: string) {
        return this.clientsService.findOne(req.user.tenantId, id);
    }

    @Patch(':id')
    update(@Request() req: any, @Param('id') id: string, @Body() dto: UpdateClientDto) {
        return this.clientsService.update(req.user.tenantId, id, dto);
    }

    @Delete(':id')
    remove(@Request() req: any, @Param('id') id: string) {
        return this.clientsService.remove(req.user.tenantId, id);
    }
}

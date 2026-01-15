import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { AssetsService } from './assets.service';
import { CreateAssetDto, UpdateAssetDto } from './dto/asset.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('assets')
@UseGuards(JwtAuthGuard)
export class AssetsController {
    constructor(private readonly assetsService: AssetsService) { }

    @Post()
    create(@Request() req: any, @Body() createAssetDto: CreateAssetDto) {
        return this.assetsService.create(req.user.tenantId, createAssetDto);
    }

    @Get()
    findAll(@Request() req: any) {
        return this.assetsService.findAll(req.user.tenantId);
    }

    @Get(':id')
    findOne(@Request() req: any, @Param('id') id: string) {
        return this.assetsService.findOne(req.user.tenantId, id);
    }

    @Patch(':id')
    update(@Request() req: any, @Param('id') id: string, @Body() updateAssetDto: UpdateAssetDto) {
        return this.assetsService.update(req.user.tenantId, id, updateAssetDto);
    }

    @Delete(':id')
    remove(@Request() req: any, @Param('id') id: string) {
        return this.assetsService.remove(req.user.tenantId, id);
    }
}

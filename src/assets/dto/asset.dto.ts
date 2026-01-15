import { IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID, IsJSON } from 'class-validator';
import { AssetStatus } from '@prisma/client';

export class CreateAssetDto {
    @IsString()
    @IsNotEmpty()
    hostname: string;

    @IsString()
    @IsOptional()
    ipAddress?: string;

    @IsEnum(AssetStatus)
    @IsOptional()
    status?: AssetStatus;

    @IsOptional()
    specs?: any; // strict JSON validation can be added later

    @IsUUID()
    @IsNotEmpty()
    clientId: string;
}

export class UpdateAssetDto {
    @IsString()
    @IsOptional()
    hostname?: string;

    @IsString()
    @IsOptional()
    ipAddress?: string;

    @IsEnum(AssetStatus)
    @IsOptional()
    status?: AssetStatus;

    @IsOptional()
    specs?: any;
}

import { IsNotEmpty, IsOptional, IsString, IsEmail } from 'class-validator';

export class CreateClientDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    contactInfo?: string;
}

export class UpdateClientDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    contactInfo?: string;
}

import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import * as argon2 from 'argon2';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) { }

    async register(dto: RegisterDto) {
        // 1. Check if user already exists
        const existingUser = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });
        if (existingUser) throw new ConflictException('User already exists');

        // 2. Hash password
        const hashedPassword = await argon2.hash(dto.password);

        // 3. Create Tenant & User transaction
        // Note: In a real scenario we might want to separate Tenant creation from User signup or handle it differently
        const result = await this.prisma.$transaction(async (tx) => {
            const tenant = await tx.tenant.create({
                data: {
                    name: dto.tenantName,
                },
            });

            const user = await tx.user.create({
                data: {
                    email: dto.email,
                    passwordHash: hashedPassword,
                    role: 'ADMIN',
                    tenantId: tenant.id,
                },
            });

            return { user, tenant };
        });

        return this.signToken(result.user.id, result.user.email, result.tenant.id);
    }

    async login(dto: LoginDto) {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });
        if (!user) throw new UnauthorizedException('Invalid credentials');

        const matches = await argon2.verify(user.passwordHash, dto.password);
        if (!matches) throw new UnauthorizedException('Invalid credentials');

        return this.signToken(user.id, user.email, user.tenantId);
    }

    async signToken(userId: string, email: string, tenantId: string) {
        const payload = {
            sub: userId,
            email,
            tenantId,
        };

        return {
            access_token: await this.jwtService.signAsync(payload),
        };
    }
}

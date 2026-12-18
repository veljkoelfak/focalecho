import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly jwtService: JwtService,
    ) {}

    private buildAuthResponse(user: User) { // Helper metoda za kreiranje odgovara za auth. OBAVEZNO BEZ PASSWORDHASH!!!
        const payload = { sub: user.id, email: user.email, role: user.role };
        const accessToken = this.jwtService.sign(payload);
        return {
            accessToken, 
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                xpPoints: user.xpPoints,
                createdAt: user.createdAt,
            },
        };
    }
    
    async registerUser(username: string, email: string, password: string) {  // Registracija korisnika
        const existingUser = await this.userRepository.findOne({ where: { email } });

        if (existingUser) {
            throw new ConflictException('This email is already registered.');
        }

        const hashedPassword = await bcrypt.hash(password, 10); // Hashiranje uz 10 rundi soli
        const newUser = this.userRepository.create({
            username,
            email,
            passwordHash: hashedPassword,
        });

        const savedUser = await this.userRepository.save(newUser);

        return this.buildAuthResponse(savedUser);
    }

    async loginUser(email: string, password: string) {
        const user = await this.userRepository.findOne({ where: { email } });

        if (!user) {
            throw new UnauthorizedException('Invalid email or password.'); // Bolje staviti email ili password da se ne bi otkrila koji od njih
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password.');
        }

        return this.buildAuthResponse(user);
    }
}

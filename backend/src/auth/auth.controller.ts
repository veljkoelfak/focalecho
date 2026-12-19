import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register') // Dodat dto umesto body za HTTP POST register
    register(@Body() dto: RegisterDto) {
        return this.authService.registerUser(dto.username, dto.email, dto.password);
    }

    @Post('login') // Login uz HTTP POST, salje se AuthService
    login(@Body() body: { identifier: string; password: string }) {
        return this.authService.loginUser(body.identifier, body.password);
    }

    @UseGuards(AuthGuard('jwt')) // Ruta za testiranje, HTTP GET
    @Get('me')
    getProfile(@Request() req: any) {
        return req.user;
  }
}   

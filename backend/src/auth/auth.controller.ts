import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register') // Registracija uz HTTP POST, salje se AuthService
    register(@Body() body: { username: string; email: string; password: string }) {
        return this.authService.registerUser(body.username, body.email, body.password);
    }

    @Post('login') // Login uz HTTP POST, salje se AuthService
    login(@Body() body: { email: string; password: string }) {
        return this.authService.loginUser(body.email, body.password);
    }

    @UseGuards(AuthGuard('jwt')) // Ruta za testiranje, HTTP GET
    @Get('me')
    getProfile(@Request() req: any) {
        return req.user;
  }
}   

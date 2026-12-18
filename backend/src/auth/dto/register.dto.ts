import { IsEmail, IsString, MinLength, MaxLength, Matches } from 'class-validator';

export class RegisterDto {
    @IsString()
    @MinLength(6, { message: 'Username must be at least 6 characters long.' })
    @MaxLength(25, { message: 'Username cannot exceed 25 characters.' })
    username: string;

    @IsEmail({}, { message: 'Please provide a valid email address.' })
    email: string;

    @IsString()
    @MinLength(8, { message: 'Password must be at least 8 characters long.' })
    @MaxLength(64, { message: 'Password cannot exceed 64 characters.' })
    @Matches(/[A-Z]/, {
        message: 'Password must contain at least 1 uppercase letter.',
    })
    @Matches(/[a-z]/, {
        message: 'Password must contain at least 1 lowercase letter.',
    })
    @Matches(/\d/, {
        message: 'Password must contain at least 1 number.',
    })
    @Matches(/[\W_]/, {
        message: 'Password must contain at least 1 special character.',
    })
    password: string;

}
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes( // Dodavanje za password requirements
      new ValidationPipe({
        whitelist: true, // Strip svega sto nema dekorator
        forbidNonWhitelisted: true, // Error umesto slanja
        transform: true, // payload u DTO
      }),
    );

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();

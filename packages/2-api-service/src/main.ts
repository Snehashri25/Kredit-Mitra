import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for frontend communication
  app.enableCors({
    origin: '*', // In production, restrict this to your frontend's domain
  });

  const port = process.env.API_PORT || 3000;
  await app.listen(port);
  console.log(`API Service is running on: http://localhost:${port}`);
}
bootstrap();

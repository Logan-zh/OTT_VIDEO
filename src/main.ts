import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { mkdirSync } from 'fs';
import { join } from 'path';

async function bootstrap() {
  mkdirSync(join(__dirname, '..', 'data'), { recursive: true });
  mkdirSync(join(__dirname, '..', 'uploads', 'thumbnails'), { recursive: true });
  mkdirSync(join(__dirname, '..', 'uploads', 'videos'), { recursive: true });

  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3001',
    credentials: true,
  });

  // Serve uploaded files as static
  const express = app.getHttpAdapter().getInstance();
  express.use('/uploads', require('express').static(join(__dirname, '..', 'uploads')));

  await app.listen(3000);
  console.log('AstraStream API running on http://localhost:3000/api');
}
bootstrap();


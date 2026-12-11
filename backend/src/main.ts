import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Boostrap');

  // Adds security-related HTTP headers to protect the application
  app.use(helmet());

  // Allows requests from the frontend origin and enables cookie/credential sharing
  app.use(
    cors({
      origin: [process.env.FRONTEND_URL || 'http://localhost:3000'],
      credentials: true,
    }),
  );

  // Logs incoming HTTP requests (method, URL, status, response time)
  app.use(morgan('combined'));

  await app.listen(process.env.PORT ?? 9000);
}

await bootstrap();

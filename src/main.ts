import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import * as colors from 'colors';
import * as morgan from 'morgan';
import { AppModule } from './app.module';
import { morganFormat } from './shared/morgan-format';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn'],
  });
  const configService = app.get<ConfigService>(ConfigService);
  const port = configService.get<number>('PORT', 4000);
  colors.enable();

  // Middleware
  app.use([morgan(morganFormat)]);

  // Cors Policy
  app.enableCors({
    origin: [configService.get('WEBSITE_URL') as string],
    credentials: true,
  });

  app.setGlobalPrefix('api');

  await app.listen(port, () => {
    console.log(`Server is running on port ${port}`.green.bold);
  });
}
bootstrap();

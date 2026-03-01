import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(private config: ConfigService) {
    super({
      datasources: {
        db: {
          url: config.get('DATABASE_URL'),
        },
      },
    });
  }

  async onModuleInit() {
    console.log('Connecting to database...'.yellow.bold);
    await this.$connect();
    console.log('DATABASE CONNECTED'.blue.bold);
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  pageCounter = (total: number, page: number, pageSize: number) => {
    const totalPages = Math.ceil(total / pageSize);
    const currentPage = page > totalPages ? 1 : page;

    return currentPage;
  };

  generateUUID = () => {
    return uuidv4();
  };
}

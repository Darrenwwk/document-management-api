import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDocumentDto, QueryDto } from './document.validator';
import { DocumentType } from './types';

@Injectable()
export class DocumentService {
  constructor(private readonly prisma: PrismaService) {}

  async listDocuments(query: QueryDto) {
    const { page, pageSize, sortField, sortOrder, search, folderId } = query;

    let parentFolderId: number | null = null;

    if (folderId) {
      const folder = await this.prisma.document.findFirst({
        where: {
          refId: folderId,
          deletedAt: null,
          type: DocumentType.FOLDER,
        },
        select: {
          id: true,
        },
      });

      if (!folder) {
        throw new HttpException('Folder not found', HttpStatus.NOT_FOUND);
      }

      parentFolderId = folder.id;
    }

    const where: Prisma.DocumentWhereInput = {
      deletedAt: null,
      parentId: parentFolderId,
    };

    if (search) {
      where.name = { contains: search };
    }

    const total = await this.prisma.document.count({ where });
    const currentPage = this.prisma.pageCounter(total, page, pageSize);

    const documents = await this.prisma.document.findMany({
      where,
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
      orderBy: {
        [sortField ?? 'createdAt']: sortOrder ?? 'desc',
      },
      select: {
        refId: true,
        name: true,
        type: true,
        createdBy: true,
        createdAt: true,
        file: {
          select: {
            refId: true,
            fileSize: true,
          },
        },
      },
    });

    return {
      total,
      page: currentPage,
      rows: documents,
    };
  }

  async createDocument(body: CreateDocumentDto) {
    const { name, folderId, type } = body;
    const newDocument = await this.prisma.$transaction(async (trx) => {
      let parentFolder: { id: number } | null = null;

      if (folderId) {
        const response = await trx.document.findFirst({
          where: {
            refId: folderId,
            deletedAt: null,
            type: DocumentType.FOLDER,
          },
          select: { id: true },
        });

        if (!response) {
          throw new HttpException('Folder not found', HttpStatus.NOT_FOUND);
        }

        parentFolder = response;
      }

      return await trx.document.create({
        // demo purposes only
        data: {
          name,
          type,
          ...(!!parentFolder
            ? { parent: { connect: { id: parentFolder.id } } }
            : {}),
          ...(type === DocumentType.FILE
            ? {
                file: {
                  create: {
                    mimeType: 'application/pdf',
                    storagePath: 'https://example.com/file.pdf',
                    fileSize: 649,
                  },
                },
              }
            : {}),
          createdBy: 'user',
        },
        select: {
          refId: true,
        },
      });
    });

    return { id: newDocument.refId };
  }
}

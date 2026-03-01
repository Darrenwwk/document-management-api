import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ZodValidationPipe } from 'src/shared/validators/validation.pipe';
import {
  CreateDocumentDto,
  createDocumentSchema,
  QueryDto,
  querySchema,
} from './document.validator';
import { DocumentService } from './document.services';

@Controller('documents')
export class DocumentController {
  constructor(private readonly documentService: DocumentService) {}

  @Get()
  getDocuments(@Query(new ZodValidationPipe(querySchema)) query: QueryDto) {
    return this.documentService.listDocuments(query);
  }

  @Post()
  createDocument(
    @Body(new ZodValidationPipe(createDocumentSchema)) body: CreateDocumentDto,
  ) {
    return this.documentService.createDocument(body);
  }
}

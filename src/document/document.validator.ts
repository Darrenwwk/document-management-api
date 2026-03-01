import { z } from 'zod/v4';
import { paginationSchema } from 'src/shared/validators';
import { uuidSchema } from 'src/shared/validators';
import { DocumentType } from './types';

export const createDocumentSchema = z.object({
  name: z.string(),
  folderId: z.string().optional(),
  type: z.enum([DocumentType.FOLDER, DocumentType.FILE]),
});

export type CreateDocumentDto = z.infer<typeof createDocumentSchema>;

export const querySchema = z.object({
  ...paginationSchema.shape,
  search: z.string().optional(),
  folderId: uuidSchema.optional(),
});

export type QueryDto = z.infer<typeof querySchema>;

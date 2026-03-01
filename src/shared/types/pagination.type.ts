enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

export interface Pagination {
  page: number;
  pageSize: number;
  sortField: string;
  sortOrder: SortOrder;
}

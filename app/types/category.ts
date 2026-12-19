// export type Category = {
//   id: string;
//   name: string;
//   description: string|null;
//   imageUrl: string|null;
//   sortOrder: number;
// };

export type Category = {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
};

export type categoriesRequest = {
  page?: number;
  pageSize?: number;
  isActive?: boolean;
};

export type CategoriesResponseAdmin = {
  items: Category[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};

// public response
export type VistorCategory = {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
};
// ctegory request
export type getCategoryRequest = {
  page?: number;
  pageSize?: number;
  search?: string;
};

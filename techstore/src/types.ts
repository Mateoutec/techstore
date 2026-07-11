export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  imageUrl: string;
  availability: "DISPONIBLE" | "AGOTADO" | "PROXIMAMENTE" | string;
}

export interface ProductForm {
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  imageUrl: string;
}

export interface ProductPage {
  content: Product[];
  totalPages: number;
  totalElements: number;
  number: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

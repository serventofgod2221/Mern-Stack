// export interface Product {
//     id: number;
//   title: string;
//   description: string;
//   createdAt: string;
//   updatedAt: string;
//   userId: string;
// }
// export interface ProductResponse {
//   items: Product[];
//   totalCount: number;
// }
export interface Product {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface ProductResponse {
  items: Product[]; // Array of Product objects
  totalCount: number; // Total number of products
}

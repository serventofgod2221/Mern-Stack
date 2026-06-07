import { createReducer, on } from '@ngrx/store';
// import { loadProductsSuccess, loadProductsFailure } from '../actions/product';

export interface ProductState {
  products: any[];
  error: string | null;
}

export const initialState: ProductState = {
  products: [],
  error: null,
};

export const productReducer = createReducer(
  initialState,
  // on(loadProductsSuccess, (state, { products }) => ({
  //   ...state,
  //   products,
  //   error: null,
  // })),
  // on(loadProductsFailure, (state, { error }) => ({
  //   ...state,
  //   error,
  // })),
);

// import { createReducer, on } from '@ngrx/store';
// import * as productActions from '../actions/product';
// import { Product } from '../../core/models/product';

// export interface ProductState {
//   items: Product[];
//   loading: boolean;
//   error: string | null;
//   currentPage: number;
//   itemsPerPage: number;
//   totalCount: number;
//   searchQuery: string;
// }

// export const initialState: ProductState = {
//   items: [],
//   loading: false,
//   error: null,
//   currentPage: 1,
//   itemsPerPage: 6,
//   totalCount: 0,
//   searchQuery: '',
// };

// export const productReducer = createReducer(
//   initialState,

//   // Fetch
//   on(productActions.fetchProducts, (state) => ({
//     ...state,
//     loading: true,
//     error: null,
//   })),

//   on(productActions.fetchProductsSuccess, (state, { items, totalCount, newPage }) => ({
//     ...state,
//     loading: false,
//     items: newPage ? items : [...state.items, ...items],
//     totalCount,
//     currentPage: newPage ? 1 : state.currentPage,
//   })),

//   on(productActions.fetchProductsFailure, (state, { error }) => ({
//     ...state,
//     loading: false,
//     error,
//   })),

//   // Add
//   on(productActions.addProductSuccess, (state, { product }) => ({
//     ...state,
//     items: [...state.items, product],
//   })),

//   // Update
//   on(productActions.updateProductSuccess, (state, { product }) => ({
//     ...state,
//     items: state.items.map((item) => (item.id === product.id ? product : item)),
//   })),

//   // Delete
//   on(productActions.deleteProductSuccess, (state, { id }) => ({
//     ...state,
//     items: state.items.filter((item) => item.id !== id),
//   })),

//   // UI
//   on(productActions.setPage, (state, { page }) => ({
//     ...state,
//     currentPage: page,
//   })),

//   on(productActions.setSearchQuery, (state, { searchQuery }) => ({
//     ...state,
//     searchQuery,
//     currentPage: 1,
//   })),
// );

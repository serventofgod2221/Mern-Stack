// import { Injectable } from '@angular/core';
// import { BehaviorSubject, Observable, Subject } from 'rxjs';
// import { scan, tap } from 'rxjs/operators';
// import { Product, ProductState } from '../core/models/product';
// import { ProductService } from '../core/services/product';

// @Injectable({
//   providedIn: 'root',
// })
// export class ProductStore {
//   private initialState: ProductState = {
//     items: [],
//     loading: false,
//     error: null,
//     currentPage: 1,
//     itemsPerPage: 6,
//     totalCount: 0,
//     searchQuery: '',
//   };

//   private state = new BehaviorSubject<ProductState>(this.initialState);
//   private actions = new Subject<Action>();

//   // Selectors
//   readonly state$ = this.state.asObservable();
//   readonly items$ = this.select((state) => state.items);
//   readonly loading$ = this.select((state) => state.loading);
//   readonly error$ = this.select((state) => state.error);
//   readonly totalCount$ = this.select((state) => state.totalCount);
//   readonly currentPage$ = this.select((state) => state.currentPage);

//   constructor(private productService: ProductService) {
//     this.actions
//       .pipe(
//         scan(
//           (state: ProductState, action: Action) => this.reducer(state, action),
//           this.initialState,
//         ),
//         tap((state) => this.state.next(state)),
//       )
//       .subscribe();
//   }

//   private select<T>(selector: (state: ProductState) => T): Observable<T> {
//     return new Observable<T>((subscriber) => {
//       return this.state$.subscribe((state) => subscriber.next(selector(state)));
//     });
//   }

//   private reducer(state: ProductState, action: Action): ProductState {
//     switch (action.type) {
//       case 'SET_PAGE':
//         return { ...state, currentPage: action.payload };

//       case 'SET_SEARCH':
//         return { ...state, searchQuery: action.payload, currentPage: 1 };

//       case 'FETCH_START':
//         return { ...state, loading: true, error: null };

//       case 'FETCH_SUCCESS':
//         return {
//           ...state,
//           loading: false,
//           items: action.payload.newPage
//             ? action.payload.items
//             : [...state.items, ...action.payload.items],
//           totalCount: action.payload.totalCount,
//           error: null,
//         };

//       case 'FETCH_ERROR':
//         return { ...state, loading: false, error: action.payload };

//       case 'ADD_SUCCESS':
//         return { ...state, items: [...state.items, action.payload] };

//       case 'UPDATE_SUCCESS':
//         return {
//           ...state,
//           items: state.items.map((item) => (item.id === action.payload.id ? action.payload : item)),
//         };

//       case 'DELETE_SUCCESS':
//         return {
//           ...state,
//           items: state.items.filter((item) => item.id !== action.payload),
//         };

//       default:
//         return state;
//     }
//   }

//   // Actions
//   setPage(page: number): void {
//     this.dispatch({ type: 'SET_PAGE', payload: page });
//     this.loadProducts();
//   }

//   setSearchQuery(query: string): void {
//     this.dispatch({ type: 'SET_SEARCH', payload: query });
//     this.loadProducts(true);
//   }

//   loadProducts(newPage: boolean = false): void {
//     const state = this.state.getValue();

//     this.dispatch({ type: 'FETCH_START' });

//     this.productService
//       .getProducts(state.currentPage, state.itemsPerPage, state.searchQuery)
//       .subscribe({
//         next: (response) => {
//           this.dispatch({
//             type: 'FETCH_SUCCESS',
//             payload: {
//               items: response.items,
//               totalCount: response.totalCount,
//               newPage,
//             },
//           });
//         },
//         error: (error) => {
//           this.dispatch({ type: 'FETCH_ERROR', payload: error.message });
//         },
//       });
//   }

//   addProduct(data: Partial<Product>): void {
//     this.productService.addProduct(data).subscribe({
//       next: (newItem) => {
//         this.dispatch({ type: 'ADD_SUCCESS', payload: newItem });
//       },
//       error: (error) => {
//         this.dispatch({ type: 'FETCH_ERROR', payload: error.message });
//       },
//     });
//   }

//   updateProduct(id: number, data: Partial<Product>): void {
//     this.productService.updateProduct(id, data).subscribe({
//       next: (updatedItem) => {
//         this.dispatch({ type: 'UPDATE_SUCCESS', payload: updatedItem });
//       },
//       error: (error) => {
//         this.dispatch({ type: 'FETCH_ERROR', payload: error.message });
//       },
//     });
//   }

//   deleteProduct(id: number): void {
//     this.productService.deleteProduct(id).subscribe({
//       next: () => {
//         this.dispatch({ type: 'DELETE_SUCCESS', payload: id });
//       },
//       error: (error) => {
//         this.dispatch({ type: 'FETCH_ERROR', payload: error.message });
//       },
//     });
//   }

//   private dispatch(action: Action): void {
//     this.actions.next(action);
//   }
// }

// interface Action {
//   type: string;
//   payload?: any;
// }

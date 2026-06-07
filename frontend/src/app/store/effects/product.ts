// import { Injectable } from '@angular/core';
// import { Actions, createEffect, ofType } from '@ngrx/effects';
// import { of } from 'rxjs';
// import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
// import { ProductService } from '../../core/services/product';
// import * as productActions from '../actions/product';
// import { ToastrService } from 'ngx-toastr';

// @Injectable()
// export class ProductEffects {
//   constructor(
//     private actions$: Actions,
//     private productService: ProductService,
//     private toastr: ToastrService,
//   ) {}

//   fetchProducts$ = createEffect(() =>
//     this.actions$.pipe(
//       ofType(productActions.fetchProducts),
//       switchMap(({ page, itemsPerPage, searchQuery, newPage }) =>
//         this.productService.getProducts(page, itemsPerPage, searchQuery).pipe(
//           map((response) =>
//             productActions.fetchProductsSuccess({
//               items: response.items,
//               totalCount: response.totalCount,
//               newPage,
//             }),
//           ),
//           catchError((error) => of(productActions.fetchProductsFailure({ error: error.message }))),
//         ),
//       ),
//     ),
//   );

//   addProduct$ = createEffect(() =>
//     this.actions$.pipe(
//       ofType(productActions.addProduct),
//       mergeMap(({ title, description }) =>
//         this.productService.addProduct({ title, description }).pipe(
//           map((product) => {
//             this.toastr.success('Products added successfully', 'Success');
//             return productActions.addProductSuccess({ product });
//           }),
//           catchError((error) => {
//             this.toastr.error('Failed to add Product', 'Error');
//             return of(productActions.addProductFailure({ error: error.message }));
//           }),
//         ),
//       ),
//     ),
//   );

//   updateProduct$ = createEffect(() =>
//     this.actions$.pipe(
//       ofType(productActions.updateProduct),
//       mergeMap(({ id, data }) =>
//         this.productService.updateProduct(id, data).pipe(
//           map((product) => {
//             this.toastr.success('Product updated successfully', 'Success');
//             return productActions.updateProductSuccess({ product });
//           }),
//           catchError((error) => {
//             this.toastr.error('Failed to update Product', 'Error');
//             return of(productActions.updateProductFailure({ error: error.message }));
//           }),
//         ),
//       ),
//     ),
//   );

//   deleteProduct$ = createEffect(() =>
//     this.actions$.pipe(
//       ofType(productActions.deleteProduct),
//       mergeMap(({ id }) =>
//         this.productService.deleteProduct(id).pipe(
//           map(() => {
//             this.toastr.success('Product deleted successfully', 'Success');
//             return productActions.deleteProductSuccess({ id });
//           }),
//           catchError((error) => {
//             this.toastr.error('Failed to delete Product', 'Error');
//             return of(productActions.deleteProductFailure({ error: error.message }));
//           }),
//         ),
//       ),
//     ),
//   );
// }

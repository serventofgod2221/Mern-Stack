// // Product.component.ts
// import { Component, OnInit } from '@angular/core';
// import { ProductService, Product } from '../core/services/product';
// import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
// import { Observable } from 'rxjs';
// import { Store } from '@ngrx/store';
// import { ProductCard } from '../components/controls/product-card/product-card';
// import { Modal } from '../components/controls/modal/modal';
// import { CommonModule } from '@angular/common';
// import { RouterModule } from '@angular/router';
// import { Footer } from '../components/footer/footer';
// // import { loadProducts, addProductSuccess, loadProductsFailure } from '../core/services/product';

// interface AppState {
//   product: any;
// }
// @Component({
//   imports: [ReactiveFormsModule, ProductCard, Footer, Modal, CommonModule, RouterModule],
//   import { Footer } from './../components/footer/footer';
selecimport { Product } from './../core/models/product';
tor: 'app-Product',
//   templateUrl: './product.html',
//   styleUrls: ['./product.css'],
// })
// export class ProductComponent implements OnInit {
//   products: Product[] = [];
//   searchQuery: string = '';
//   productForm: FormGroup;
//   isModalOpen = false;
//   editingItem: Product | null = null;
//   isLoading: boolean = false;
//   products$: Observable<any[]>;

//   errorMessage: string = '';

//   constructor(
//     private store: Store<AppState>,
//     private productService: ProductService,
//     private fb: FormBuilder,
//   ) {
//     this.products$ = store.select((state) => state.product.products);
//     this.productForm = this.fb.group({
//       title: ['', [Validators.required]],
//       description: ['', [Validators.required]],
//     });
//   }

//   ngOnInit(): void {
//     // Fetch products when the component is initialized
//     this.productService.fetchProducts();

//     // Subscribe to the BehaviorSubject's observable to get updates on products
//     this.productService.products$.subscribe({
//       next: (products) => {
//         this.products = products;
//       },
//       error: (error) => {
//         this.errorMessage = 'Error fetching products';
//       },
//     });
//   }

//   handleDelete(id: number): void {
//     this.productService.deleteProduct(id).subscribe({
//       next: () => {
//         console.log('Product deleted');
//       },
//       error: (error) => {
//         this.errorMessage = 'Error deleting product';
//       },
//     });
//   }

//   handleAdd(product: Product): void {
//     this.productService.addProduct(product).subscribe({
//       next: (newProduct) => {
//         console.log('Product added', newProduct);
//       },
//       error: (error) => {
//         this.errorMessage = 'Error adding product';
//       },
//     });
//   }

//   handleUpdate(product: Product): void {
//     this.productService.updateProduct(product).subscribe({
//       // next: (updatedProduct) => {
//       //   console.log('Product updated', updatedProduct);
//       // },
//       // error: (error) => {
//       //   this.errorMessage = 'Error updating product';
//       // },
//     });
//   }

//   openModal(item: Product | null = null): void {
//     if (item) {
//       this.editingItem = item;
//       this.productForm.setValue({
//         title: item.title,
//         description: item.description,
//       });
//     } else {
//       this.editingItem = null;
//       this.productForm.reset();
//     }
//     this.isModalOpen = true;
//   }

//   closeModal(): void {
//     this.isModalOpen = false;
//   }

//   handleSubmit(): void {
//     if (this.productForm.invalid) {
//       return;
//     }
//     const { title, description } = this.productForm.value;
//     const newProduct: Product = { id: Date.now(), title, description };

//     if (this.editingItem) {
//       this.productService.updateProduct({ ...this.editingItem, ...newProduct });
//     } else {
//       this.productService.addProduct(newProduct);
//     }

//     this.closeModal();
//   }

//   handleSearchChange(): void {
//     this.productService.loadProducts(1, this.searchQuery);
//   }

//   handleLoadMore(): void {
//     this.productService.setPage(2); // Example: page 2
//     this.productService.loadProducts(2, this.searchQuery);
//   }
// }

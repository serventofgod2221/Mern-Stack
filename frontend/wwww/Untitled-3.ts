// import { Component, OnInit, OnDestroy } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import {
//   Subject,
//   Observable,
//   debounceTime,
//   distinctUntilChanged,
//   takeUntil,
//   take,
//   map,
// } from 'rxjs';
// import { ProductStore } from '../store/product';
// import { Product } from '../core/models/product';
// // import { ToastService } from '../../core/services/toast.service';

// @Component({
//   standalone: true,
//   selector: 'app-product',
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './product.html',
//   styleUrls: ['./product.css'],
// })
// export class ProductComponent implements OnInit, OnDestroy {
//   productForm!: FormGroup;
//   isModalOpen = false;
//   editingItem: Product | null = null;
//   searchQuery = '';

//   private destroy$ = new Subject<void>();
//   private searchSubject = new Subject<string>();

//   // Observables from store
//   items$!: Observable<Product[]>;
//   loading$!: Observable<boolean>;
//   error$!: Observable<any>;
//   totalCount$!: Observable<number>;
//   currentPage$!: Observable<number>;
//   showLoadMore$!: Observable<boolean>;

//   constructor(
//     private productStore: ProductStore,
//     private fb: FormBuilder,
//     // private toastService: ToastService,
//   ) {
//     this.createForm();

//     this.items$ = this.productStore.items$;
//     this.loading$ = this.productStore.loading$;
//     this.error$ = this.productStore.error$;
//     this.totalCount$ = this.productStore.totalCount$;
//     this.currentPage$ = this.productStore.currentPage$;
//     this.showLoadMore$ = this.productStore.state$.pipe(
//       map((state) => state.items.length < state.totalCount),
//     );
//   }

//   ngOnInit(): void {
//     this.productStore.loadProducts(true);

//     // Set up debounced search
//     this.searchSubject
//       .pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$))
//       .subscribe((query) => {
//         this.productStore.setSearchQuery(query);
//       });
//   }

//   ngOnDestroy(): void {
//     this.destroy$.next();
//     this.destroy$.complete();
//   }

//   private createForm(): void {
//     this.productForm = this.fb.group({
//       title: ['', [Validators.required, Validators.maxLength(100)]],
//       description: ['', [Validators.required, Validators.maxLength(255)]],
//     });
//   }

//   onSearchChange(query: string): void {
//     this.searchQuery = query;
//     this.searchSubject.next(query);
//   }

//   openModal(item?: Product): void {
//     this.isModalOpen = true;

//     if (item) {
//       this.editingItem = item;
//       this.productForm.patchValue({
//         title: item.title,
//         description: item.description,
//       });
//     } else {
//       this.editingItem = null;
//       this.productForm.reset();
//     }
//   }

//   closeModal(): void {
//     this.isModalOpen = false;
//     this.editingItem = null;
//     this.productForm.reset();
//   }

//   onSubmit(): void {
//     if (this.productForm.invalid) {
//       return;
//     }

//     const formData = this.productForm.value;

//     if (this.editingItem) {
//       this.productStore.updateProduct(this.editingItem.id!, formData);
//       // this.toastService.success('Product updated successfully');
//     } else {
//       this.productStore.addProduct(formData);
//       // this.toastService.success('Product added successfully');
//     }

//     this.closeModal();
//   }

//   onDelete(id: number): void {
//     if (confirm('Are you sure you want to delete this Product?')) {
//       this.productStore.deleteProduct(id);
//       // this.toastService.success('Product deleted successfully');
//     }
//   }

//   loadMore(): void {
//     this.productStore.currentPage$.pipe(take(1)).subscribe((page) => {
//       this.productStore.setPage(page + 1);
//     });
//   }
// }

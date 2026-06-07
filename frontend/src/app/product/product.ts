import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Header } from '../components/header/header';
import { debounceTime, distinctUntilChanged, Observable, switchMap } from 'rxjs';
import { Footer } from '../components/footer/footer';
import { ProductCard } from '../components/controls/product-card/product-card';
import { Product } from '../core/models/product';
import { Modal } from '../components/controls/modal/modal';
import { ProductService } from '../core/services/product';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [Header, Footer, ProductCard, Modal, CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent implements OnInit {
  products$!: Observable<Product[]>;
  loading$!: Observable<boolean>;
  hasMore$!: Observable<boolean>;
  productForm!: FormGroup;
  loading = false;
  submitted = false;
  isUpdate = false;
  modalTitle = '';
  error = '';
  selectedProduct: Product | null = null;
  searchControl = new FormControl('');
  results: any[] = [];
  userInputType = 'text';
  emailInputType = 'email';
  passwordInputType = 'password';
  userPlaceholder = 'Title';
  phonePlaceholder = 'Description';
  emailPlaceholder = 'Email';
  passwordPlaceholder = 'Password';
  userClassName = '';

  constructor(
    private productService: ProductService,
    private formBuilder: FormBuilder,
    private toastr: ToastrService,
  ) {}

  showSuccess() {
    this.toastr.success('Data saved successfully!', 'Success');
  }
  ngOnInit() {
    this.products$ = this.productService.products$;
    this.loading$ = this.productService.loading$;
    this.hasMore$ = this.productService.hasMore$;

    this.productService.refresh();

    this.productForm = this.formBuilder.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
    });
    this.searchControl.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe((term) => {
        this.productService.search(term);
        console.log(this.hasMore$);
      });
  }

  loadMore() {
    this.productService.loadMore();
  }
  isModalOpen = false;

  addProduct() {
    this.isModalOpen = true;
    this.isUpdate = false;
    this.modalTitle = 'Add New Product';
  }

  openEditModal(product: any) {
    this.selectedProduct = product;
    this.isModalOpen = true;
    this.isUpdate = true;
    this.modalTitle = 'Edit Product';
    this.productForm.patchValue({
      title: product.title,
      description: product.description,
    });
  }

  handleClose() {
    this.isModalOpen = false;
    this.isUpdate = false;
    this.productForm.reset();
  }

  handleOpen() {
    this.isModalOpen = true;
  }

  handleLoadMore() {
    this.productService.loadMore();
  }

  get f() {
    return this.productForm.controls;
  }
  handleSearchChange(): void {
    this.searchControl.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe((term) => {
        this.productService.search(term);
      });
  }
  onSubmit() {
    if (this.productForm.invalid) return;
    this.submitted = true;

    this.loading = true;
    const request$ =
      this.isUpdate && this.selectedProduct
        ? this.productService.updateProduct(this.productForm.value, this.selectedProduct!.id)
        : this.productService.createProduct(this.productForm.value);

    request$.subscribe({
      next: () => this.handleSuccess(),
      error: (err) => this.handleError(err),
    });
  }

  handleSuccess() {
    setTimeout(() => {
      this.toastr.success('Product saved!');
    }, 50);

    this.loading = false;
    this.productForm.reset();
    this.isModalOpen = false;
    this.isUpdate = false;
    this.selectedProduct = null;
  }

  handleError(err: any) {
    this.loading = false;
    console.log(this.productForm.value);
    this.productForm.reset();
    setTimeout(() => {
      this.toastr.error('Server Error');
    }, 50);
    console.error('Request failed', err);
  }
}

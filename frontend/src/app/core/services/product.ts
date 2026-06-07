// Product.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, finalize, Observable, tap } from 'rxjs';
import { Product, ProductResponse } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  // private ProductsSource = new BehaviorSubject<Product[]>([]);
  // currentProducts = this.ProductsSource.asObservable();
  // private currentPageSource = new BehaviorSubject<number>(1);
  // currentPage = this.currentPageSource.asObservable();
  // private searchQuerySource = new BehaviorSubject<String>('');
  // searchQuery = this.searchQuerySource.asObservable();
  // private totalCountSource = new BehaviorSubject<number>(0);
  // totalCount = this.totalCountSource.asObservable();
  // private baseUrl = 'http://localhost:8080';

  // constructor(private http: HttpClient) {}

  // // Load focus points
  // loadProducts(page: number, searchQuery: string = '') {
  //   this.http
  //     .get<Product[]>(
  //       `${this.baseUrl}/product?page=${this.currentPage}&limit=6&search=${this.searchQuery}`,
  //     )
  //     .pipe()
  //     .subscribe({
  //       next: (newProducts, totalCount) => {
  //         const current = append ? this.ProductsSource.value : [];
  //         const merged = [...current, ...newProducts].filter(
  //           (p, i, arr) => arr.findIndex((x) => x.id === p.id) === i,
  //         );

  //         this.productsSubject.next(merged);
  //       },
  //       error: (err) => console.error(err),
  //     });
  //   const filteredProducts = products.filter((product) =>
  //     product.title.toLowerCase().includes(searchQuery.toLowerCase()),
  //   );
  //   this.ProductsSource.next(filteredProducts);
  // }

  // // Add or update focus point
  // addProduct(Product: Product) {
  //   const currentProducts = this.ProductsSource.getValue();
  //   this.ProductsSource.next([...currentProducts, Product]);
  // }

  // updateProduct(updatedProduct: Product) {
  //   const currentProducts = this.ProductsSource.getValue();
  //   const index = currentProducts.findIndex((f) => f.id === updatedProduct.id);
  //   currentProducts[index] = updatedProduct;
  //   this.ProductsSource.next([...currentProducts]);
  // }

  // deleteProduct(id: number) {
  //   const currentProducts = this.ProductsSource.getValue();
  //   const filteredProducts = currentProducts.filter((Product) => Product.id !== id);
  //   this.ProductsSource.next(filteredProducts);
  // }

  // // Set current page
  // setPage(page: number) {
  //   this.currentPageSource.next(page);
  // }
  private productsSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productsSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();

  private hasMoreSubject = new BehaviorSubject<boolean>(true);
  hasMore$ = this.hasMoreSubject.asObservable();

  private totalCountSubject = new BehaviorSubject<number>(0);
  totalCount$ = this.totalCountSubject.asObservable();

  private readonly API_URL = 'http://localhost:8080';
  private page = 0;
  private limit = 6;
  private searchTerm = '';

  constructor(private http: HttpClient) {
    this.loadMore();
  }
  private fetchProducts(append = false): void {
    if (this.loadingSubject.value) return;

    this.loadingSubject.next(true);
    try {
      this.http
        .get<ProductResponse>(
          `${this.API_URL}/product?page=${this.page}&limit=${this.limit}&search=${this.searchTerm}`,
        )
        .pipe(finalize(() => this.loadingSubject.next(false)))
        .subscribe({
          next: (response: ProductResponse) => {
            const { items, totalCount } = response; // Destructuring the ProductResponse

            // Check if there are less than `limit` products, indicating no more products

            const current = append ? this.productsSubject.value : [];
            const merged = [...current, ...items].filter(
              (p, i, arr) => arr.findIndex((x) => x.id === p.id) === i,
            );
            if (merged.length < totalCount) {
              this.hasMoreSubject.next(true);
            } else {
              this.hasMoreSubject.next(false);
            }

            this.productsSubject.next(merged);

            // Optionally, track totalCount for pagination or UI
            this.totalCountSubject.next(totalCount);
          },
          error: (err) => console.error(err),
        });
    } catch (error) {}
  }
  loadMore(): void {
    if (!this.hasMoreSubject.value) return;

    this.page++;
    this.fetchProducts(true);
  }
  search(term: any): void {
    this.searchTerm = term;
    this.page = 1;

    this.fetchProducts(false);
  }
  reset(): void {
    this.page = 1;
    this.productsSubject.next([]);
  }
  refresh(): void {
    this.page = 1;
    this.searchTerm = '';

    this.fetchProducts(false);
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    this.loadingSubject.next(true);
    return this.http.post<Product>(`${this.API_URL}/product`, product).pipe(
      tap((newProduct) => {
        if (this.productsSubject.value.length % 6 === 0) this.productsSubject.value.pop();
        this.productsSubject.next([newProduct, ...this.productsSubject.value]);
      }),
      finalize(() => this.loadingSubject.next(false)),
    );
  }

  updateProduct(data: any, id: number) {
    this.loadingSubject.next(true);

    return this.http.put<Product>(`${this.API_URL}/product/${id}`, data).pipe(
      tap((newProduct) => {
        const updatedList = this.productsSubject.value.map((p) => (p.id === id ? newProduct : p));
        this.productsSubject.next(updatedList);
      }),
      finalize(() => this.loadingSubject.next(false)),
    );
  }

  remove(id: number): void {
    const filtered = this.productsSubject.value.filter((p) => p.id !== id);
    this.productsSubject.next(filtered);
  }
}

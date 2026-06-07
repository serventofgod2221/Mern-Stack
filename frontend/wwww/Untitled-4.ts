// Product.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, map, Observable } from 'rxjs';

export interface Product {
  id: number;
  title: string;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private productsSource = new BehaviorSubject<Product[]>([]);
  currentProducts = this.productsSource.asObservable();
  private currentPageSource = new BehaviorSubject<number>(1);
  currentPage = this.currentPageSource.asObservable();
  private apiUrl = 'http://localhost:8080';

  private productsSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productsSubject.asObservable(); // Expose the observable to other components

  // private currentPage: Number = 0;
  private limit = 6;
  private searchStr: string = '';

  constructor(private http: HttpClient) {}

  // Fetch products from the backend
  fetchProducts(append = false): void {
    if (this.loadingSubject.value) return;

    this.loadingSubject.next(true);

    this.http
      .get<Product[]>(
        `${this.apiUrl}/products?page=${this.currentPage}&limit=${this.limit}&search=${this.searchQuery}`,
      )
      .pipe(finalize(() => this.loadingSubject.next(false)))
      .subscribe({
        next: (newProducts) => {
          if (newProducts.length < this.limit) {
            this.hasMoreSubject.next(false);
          }
          const current = append ? this.productsSubject.value : [];
          const merged = [...current, ...newProducts].filter(
            (p, i, arr) => arr.findIndex((x) => x.id === p.id) === i,
          );

          this.productsSubject.next(merged);
        },
        error: (err) => console.error(err),
      });
  }
  searchHandle(str: any): void {
    this.searchStr = str;
    this.page = 1;
    this.hasMoreSubject.next(true);

    this.fetchProducts(false);
  }
  loadProducts(page: number, searchQuery: string = '') {
    // Simulate an API call and set data
    const Products: Product[] = [
      { id: 1, title: 'Focus 1', description: 'Description 1' },
      { id: 2, title: 'Focus 2', description: 'Description 2' },
    ];
    const filteredProducts = Products.filter((Product) =>
      Product.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
    this.productsSource.next(filteredProducts);
  }

  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product).pipe(
      map((newProduct) => {
        const currentProducts = this.productsSubject.value;
        this.productsSubject.next([...currentProducts, newProduct]); // Update the state
        return newProduct;
      }),
    );
  }

  // Update product (in backend and BehaviorSubject state)
  updateProduct(product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${product.id}`, product).pipe(
      map((updatedProduct) => {
        const currentProducts = this.productsSubject.value;
        const updatedProducts = currentProducts.map((p) =>
          p.id === product.id ? updatedProduct : p,
        );
        this.productsSubject.next(updatedProducts); // Update the state
        return updatedProduct;
      }),
    );
  }

  // Delete product (from backend and BehaviorSubject state)
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      map(() => {
        const currentProducts = this.productsSubject.value;
        const updatedProducts = currentProducts.filter((p) => p.id !== id);
        this.productsSubject.next(updatedProducts); // Update the state
      }),
    );
  }

  loadMore(): Observable<void> {
    if (!this.hasMoreSubject.value) return;

    this.fetchProducts(true);
  }
  // Load focus points
  // loadProducts(page: number, searchQuery: string = '') {
  //   // Simulate an API call and set data
  //   const Products: Product[] = [
  //     { id: 1, title: 'Focus 1', description: 'Description 1' },
  //     { id: 2, title: 'Focus 2', description: 'Description 2' },
  //   ];
  //   const filteredProducts = Products.filter((Product) =>
  //     Product.title.toLowerCase().includes(searchQuery.toLowerCase()),
  //   );
  //   this.productsSource.next(filteredProducts);
  // }

  // // Add or update focus point
  // addProduct(Product: Product) {
  //   const currentProducts = this.productsSource.getValue();
  //   this.productsSource.next([...currentProducts, Product]);
  // }

  // updateProduct(updatedProduct: Product) {
  //   const currentProducts = this.productsSource.getValue();
  //   const index = currentProducts.findIndex((f) => f.id === updatedProduct.id);
  //   currentProducts[index] = updatedProduct;
  //   this.productsSource.next([...currentProducts]);
  // }

  // deleteProduct(id: number) {
  //   const currentProducts = this.productsSource.getValue();
  //   const filteredProducts = currentProducts.filter((Product) => Product.id !== id);
  //   this.productsSource.next(filteredProducts);
  // }

  // Set current page
  // setPage(page: number) {
  //   this.currentPageSource.next(page);
  // }
}

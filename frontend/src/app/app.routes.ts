import { Routes } from '@angular/router';
import { UserComponent } from './user/user';
import { Login } from './auth/login/login';
import { Signup } from './auth/signup/signup';
import { ProductComponent } from './product/product';
import { AuthGuard } from './core/guards/auth';
// import { Product } from './models/product';

export const routes: Routes = [
  // { path: 'product', component: ProductComponent, canActivate: [AuthGuard] },
  { path: 'product', component: ProductComponent },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: '', redirectTo: '/product', pathMatch: 'full' },
];

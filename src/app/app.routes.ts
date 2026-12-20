import { Routes } from '@angular/router';
import { adminGuard } from './admin/admin.guard';

export const routes: Routes = [
  { path: '', title: 'Health Inspector Records', loadComponent: () => import('./pages/releases.component').then((m) => m.ReleasesComponent) },
  // Artists section hidden for now; re-enable by uncommenting this route and the nav link in app.component.ts.
  // { path: 'artists', title: 'Artists · Health Inspector Records', loadComponent: () => import('./pages/artists.component').then((m) => m.ArtistsComponent) },
  // Updates section hidden for now; re-enable by uncommenting these routes and the nav link in app.component.ts.
  // { path: 'updates', title: 'Updates · Health Inspector Records', loadComponent: () => import('./pages/updates.component').then((m) => m.UpdatesComponent) },
  // { path: 'blog', redirectTo: 'updates' },
  // { path: 'blog/:slug', redirectTo: 'updates' },
  { path: 'about', title: 'About · Health Inspector Records', loadComponent: () => import('./pages/about.component').then((m) => m.AboutComponent) },
  { path: 'contact', redirectTo: 'about' },
  { path: 'cart', title: 'Cart · Health Inspector Records', loadComponent: () => import('./pages/cart.component').then((m) => m.CartComponent) },
  { path: 'thanks', title: 'Thank you · Health Inspector Records', loadComponent: () => import('./pages/thanks.component').then((m) => m.ThanksComponent) },
  { path: 'admin/login', title: 'Admin login', loadComponent: () => import('./admin/login.component').then((m) => m.LoginComponent) },
  { path: 'admin', title: 'Admin', canActivate: [adminGuard], loadComponent: () => import('./admin/admin.component').then((m) => m.AdminComponent) },
  { path: '**', redirectTo: '' }
];

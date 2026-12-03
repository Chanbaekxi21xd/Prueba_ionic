import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'contact', component: Contact },
  { path: 'posts', loadChildren: () => import('./pages/posts/posts-module').then(m => m.PostsModule) },
  { path: '', redirectTo: 'home', pathMatch: 'full' }
];
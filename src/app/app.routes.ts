import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { BookForm } from './book-form/book-form';
import { BookDisplay } from './book-display/book-display';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'about', component: About },
    { path: 'books', component: BookDisplay},
    { path: 'add', component: BookForm},
    { path: 'edit/:id', component: BookForm},
    { path: '**', redirectTo: ''}   // wildcard -> home
];

import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ContactComponent } from './features/contact/contact.component';

export const routes: Routes = [
  {
    path: "home",
    component: HomeComponent,
    title: "Home Page"
  },
  {
    path: 'contact',
    component: ContactComponent,
  }
];

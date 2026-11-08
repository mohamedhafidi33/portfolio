import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ContactComponent } from './features/contact/contact.component';
import { App } from './app';

export const routes: Routes = [
  {
    path: "home",
    component: App,
    title: "Home Page"
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: "Contact Page"
  }
];

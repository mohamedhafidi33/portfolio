import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ContactComponent } from './features/contact/contact.component';
import { ExperienceComponent } from './features/experience/experience.component'
import { App } from './app';

export const routes: Routes = [
  {
    path: "",
    component: HomeComponent,
    title: "Home Page"
  },
  {
    path: "home",
    component: HomeComponent,
    title: "Home Page"
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: "Contact Page"
  },
  {
    path: 'experience',
    component: ExperienceComponent,
    title: "Experience Page"
  }
];

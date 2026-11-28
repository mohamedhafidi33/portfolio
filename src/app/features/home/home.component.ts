import { Component, inject, signal } from '@angular/core';

export type Profile = {
  name: string,
  description: string,
  roles: string[]
}

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  profile = signal<Profile> ({
    name: "Mohamed",
    description: "Software Engineer with solid knowledge in software development, team management and cybersecurity. Recognized for my problem solving approach and dedication to work, being efficiency and quality my main focuses. I develop products in my spare time and I am looking to develop my expertise in software project management.",
    roles : ['Software Engineer', 'Data Scientist', 'Tech Enthusiast']
  });
}

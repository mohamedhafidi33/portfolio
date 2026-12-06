import { Component, computed, signal, inject } from '@angular/core';
import { ConfigService } from '../../services/config-service';

@Component({
  imports: [],
  selector: 'app-experience',
  styleUrl: './experience.component.css',
  templateUrl: './experience.component.html',
})
export class ExperienceComponent {
  configService = inject(ConfigService);

  experiences = computed(() => this.getExperiences());

  title = signal<string>('Experience');

  getExperiences(){
    return this.configService.getExperiences();
  }
}

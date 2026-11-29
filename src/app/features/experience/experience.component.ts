import { Component, computed, inject } from '@angular/core';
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

  getExperiences(){
    return this.configService.getExperiences();
  }
}

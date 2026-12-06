import { Component, signal, inject, computed } from '@angular/core';
import { ConfigService } from '../../services/config-service';

@Component({
  imports: [],
  selector: 'app-qualification',
  styleUrl: './qualification.component.css',
  templateUrl: './qualification.component.html',
})
export class QualificationComponent {
  configService = inject(ConfigService);

  qualifications = computed(() => this.getQualifications());

  title = signal<string>('Qualification');

  getQualifications(){
    return this.configService.getQualifications();
  }
}

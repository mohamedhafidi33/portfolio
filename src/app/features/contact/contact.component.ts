import { Component, computed, inject } from '@angular/core';
import { ConfigService } from '../../services/config-service';

@Component({
  imports: [],
  selector: 'app-contact',
  styleUrl: './contact.component.css',
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  configService = inject(ConfigService);

  contacts = computed(() => this.getContacts());

  getContacts(){
    return this.configService.getContacts();
  }

  openLink(link: string) {
    window.open(link, '_blank')
  }
}

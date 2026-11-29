import { Service } from '@angular/core';
import { experiences, contacts } from '../configs/config'

@Service()
export class ConfigService {

  getExperiences (){
    return experiences;
  }

  getContacts(){
    return contacts;
  }
}

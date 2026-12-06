import { Service } from '@angular/core';
import { experiences, contacts, qualifications } from '../configs/config'

@Service()
export class ConfigService {

  getExperiences (){
    return experiences;
  }

  getContacts(){
    return contacts;
  }

  getQualifications(){
    return qualifications;
  }
}

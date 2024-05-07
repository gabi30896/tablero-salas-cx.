import { Injectable, inject } from '@angular/core';
import { Patient } from '../models/patient.model';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';



@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private http = inject(HttpClient);
  
  constructor (){}

  async getPatients(headquarters: string): Promise<Patient[]>{  
    
    const resultPatients = await firstValueFrom( this.http.get<Patient[]>(`http://192.168.5.156:3005/medical-orders/qx/patientlist/${headquarters}`));
    
    //console.log('Length of array', resultPatients.length)

    return resultPatients
   
  }

}

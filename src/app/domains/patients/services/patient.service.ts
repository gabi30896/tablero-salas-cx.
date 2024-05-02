import { Injectable, inject } from '@angular/core';
import { Patient } from '../models/patient.model';
import { HttpClient } from '@angular/common/http';



@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private http = inject(HttpClient);
  
  constructor (){}

  getPatients(headquarters: string){  
    
    return this.http.get<Patient[]>(`http://192.168.5.156:3005/medical-orders/qx/patientlist/${headquarters}`)

   
  }

}

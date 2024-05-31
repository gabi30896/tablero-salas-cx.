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
    
    //Consult the api and get the first value for a observablesl
    return  await firstValueFrom( this.http.get<Patient[]>(`http://192.168.5.156:3005/medical-orders/qx/patientlist/${headquarters}`));


    //USE THIS SECTION TO TEST IN LOCAL ENV
    // const patientList = firstValueFrom( this.http.get<Patient[]>(`http://localhost:3005/medical-orders/qx/patientlist/${headquarters}`));
    // console.log('Datos traidos:', patientList)
    // return  patientList
   
  }

}

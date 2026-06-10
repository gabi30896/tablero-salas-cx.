import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { BehaviorSubject } from 'rxjs';
import { Patient } from '../models/patient.model';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private socket: Socket;
  private patientsSubject = new BehaviorSubject<Patient[]>([]);
  public patients$ = this.patientsSubject.asObservable();
  private allPatients: Patient[] = [];

  constructor() {
    this.socket = io('http://localhost:3006/surgery', {
      transports: ['websocket'],
      autoConnect: true
    });

    this.socket.on('connect', () => {
      console.log(' WebSocket conectado al servidor');
    });

    this.socket.on('patientUpdate', (data: any) => {
      console.log(' Actualización recibida:', data);
      
      const patient = data.patient;
      
      // Convertir al formato Patient del frontend
      const mappedPatient: Patient = {
        firstname: patient.nombre || '',
        middlename: patient.segundoApellido || '',
        lastname: patient.apellido || '',
        secondlastname: '',
        status: patient.estado || '',
        statusdescription: patient.descripcionEstado || '',
        datatimehour: patient.fechaActualizacion || new Date().toISOString(),
        headquarter: patient.sede || ''
      };

      // Actualizar o agregar paciente
      const index = this.allPatients.findIndex(p => 
        p.firstname === mappedPatient.firstname && 
        p.lastname === mappedPatient.lastname
      );
      
      if (index >= 0) {
        this.allPatients[index] = mappedPatient;
      } else {
        this.allPatients.push(mappedPatient);
      }

      this.patientsSubject.next([...this.allPatients]);
    });

    this.socket.on('disconnect', () => {
      console.log(' WebSocket desconectado');
    });
  }

  getPatientsByHeadquarter(headquarter: string): Patient[] {
    return this.allPatients.filter(p => p.headquarter === headquarter);
  }

  filterByHeadquarter(headquarter: string) {
    this.socket.emit('filterByHeadquarter', { headquarter });
  }

  getPatientsObservable() {
    return this.patients$;
  }
}

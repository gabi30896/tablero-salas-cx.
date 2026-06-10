import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  inject,
  signal,
  OnDestroy,
  OnInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { register } from 'swiper/element/bundle';
import { Subscription } from 'rxjs';
import { PatientComponent } from '../../../components/patient/patient.component';
import { HeaderComponent } from '../../../../shared/components/header/header.component';
import { FooterComponent } from '../../../../shared/components/footer/footer.component';
import { Patient } from '../../../models/patient.model';
import { WebSocketService } from '../../../services/websocket.service';
import { PatientService } from '../../../services/patient.service';

register();

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [PatientComponent, HeaderComponent, FooterComponent, CommonModule],
  templateUrl: 'barriosunidos.component.html',
  styleUrl: 'barriosunidos.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

export class BarriosunidosComponent implements OnInit, OnDestroy {
  matrixPatients: Patient[][] = [];
  slides: number[] = [];
  colums: number[] = [0];
  rows: number[] = [];
  rowsPatient = signal(9);
  message: any = signal('Lista de pacientes');
  
  private wsSubscription!: Subscription;
  private wsService = inject(WebSocketService);
  private patientService = inject(PatientService);

  constructor() {
    for (let index = 0; index < 9; index++) {
      this.rows.push(index);
    }
  }

  ngOnInit(): void {
    this.patientService.getPatients('03').then((patients) => {
      console.log('Datos iniciales Barrios Unidos:', patients);
      this.updateMatrix(patients);
    }).catch((error) => {
      console.log('Error carga inicial:', error);
    });

    this.wsSubscription = this.wsService.getPatientsObservable().subscribe((patients) => {
      console.log('Actualizacion en tiempo real Barrios Unidos');
      const filteredPatients = patients.filter(p => p.headquarter === 'SUR');
      if (filteredPatients.length > 0) {
        this.updateMatrix(filteredPatients);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.wsSubscription) {
      this.wsSubscription.unsubscribe();
    }
  }

  private updateMatrix(patients: Patient[]): void {
    this.matrixPatients = [];
    this.slides = [];
    
    if (patients.length > 0) {
      const qtyxColums = 9;
      const qtySlides = Math.ceil(patients.length / qtyxColums);
      
      for (let index = 0; index < qtySlides; index++) {
        this.slides.push(index);
      }

      for (let i = 0; i < patients.length; i += qtyxColums) {
        let segmentPatients: Patient[] = patients.slice(i, i + qtyxColums);
        this.matrixPatients.push(segmentPatients);
      }
      
      console.log('Matrix actualizada:', this.matrixPatients.length, 'slides');
    } else {
      this.message = signal('No Hay Pacientes en Cirugia');
    }
  }
}

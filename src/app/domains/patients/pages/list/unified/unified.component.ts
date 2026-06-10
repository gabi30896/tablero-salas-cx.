import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  inject,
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

register();

@Component({
  selector: 'app-unified',
  standalone: true,
  imports: [PatientComponent, HeaderComponent, FooterComponent, CommonModule],
  templateUrl: 'unified.component.html',
  styleUrl: 'unified.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class UnifiedComponent implements OnInit, OnDestroy {
  // Solo pacientes que han tenido cambios en tiempo real
  matrixPatientsNorte: Patient[][] = [];
  matrixPatientsSur: Patient[][] = [];
  
  slidesNorte: number[] = [];
  slidesSur: number[] = [];
  
  private wsSubscription!: Subscription;
  private wsService = inject(WebSocketService);

  ngOnInit(): void {
    // NO cargar datos iniciales - solo escuchar cambios en tiempo real
    this.wsSubscription = this.wsService.getPatientsObservable().subscribe((patients) => {
      console.log('Actualizacion en tiempo real');
      
      const pacientesNorte = patients.filter(p => p.headquarter === 'NORTE');
      const pacientesSur = patients.filter(p => p.headquarter === 'SUR');
      
      if (pacientesNorte.length > 0) {
        this.updateMatrix(pacientesNorte, 'NORTE');
      }
      if (pacientesSur.length > 0) {
        this.updateMatrix(pacientesSur, 'SUR');
      }
    });
  }

  ngOnDestroy(): void {
    if (this.wsSubscription) {
      this.wsSubscription.unsubscribe();
    }
  }

  private updateMatrix(patients: Patient[], sede: string): void {
    const qtyxColums = 9;
    const matrix: Patient[][] = [];
    const slides: number[] = [];
    
    if (patients.length > 0) {
      const qtySlides = Math.ceil(patients.length / qtyxColums);
      
      for (let index = 0; index < qtySlides; index++) {
        slides.push(index);
      }

      for (let i = 0; i < patients.length; i += qtyxColums) {
        let segmentPatients: Patient[] = patients.slice(i, i + qtyxColums);
        matrix.push(segmentPatients);
      }
    }

    if (sede === 'NORTE') {
      this.matrixPatientsNorte = matrix;
      this.slidesNorte = slides;
    } else {
      this.matrixPatientsSur = matrix;
      this.slidesSur = slides;
    }
  }
}

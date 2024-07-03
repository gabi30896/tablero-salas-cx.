import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  inject,
  signal,
} from '@angular/core';
import { CommonModule, UpperCasePipe } from '@angular/common';
//-------------------SWIPERJS FRAMEWORK ------------------
import { register } from 'swiper/element/bundle';
// register Swiper custom elements
register();

//-------------PAGES-------------------------
import { PatientComponent } from '../../../components/patient/patient.component';
import { HeaderComponent } from '../../../../shared/components/header/header.component';
import { FooterComponent } from '../../../../shared/components/footer/footer.component';
import { Patient } from '../../../models/patient.model';
import { Subscription, interval } from 'rxjs';
import { Router } from '@angular/router';
import { PatientService } from '../../../services/patient.service';

//--------------MODELS-------------------------------

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [ PatientComponent, HeaderComponent,FooterComponent, CommonModule ],
  templateUrl: 'barriosunidos.component.html',
  styleUrl: 'barriosunidos.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class BarriosunidosComponent {
  matrixPatients: Patient[][] = [];
  slides: number[] = new Array();
  colums: number[] = new Array();
  rows: number[] = new Array();
  rowsPatient = signal(9);
  message: any = signal('Lista de pacientes');

  private subscription: Subscription;
  private patientService = inject(PatientService);

  constructor(private router: Router) {
    this.subscription = interval(3000).subscribe(() => {
      this.router.navigateByUrl('/barriosunidos', { skipLocationChange: true }).then(() => {
        this.router.navigate([this.router.url]);
      });
    });
  }
  reloadPage(time: number): void {
    // Utilizar interval de RxJS para recargar cada cierto tiempo
    interval(time).subscribe(() => {
      // Recargar la página
      window.location.reload();
    });
  }

  ngOnInit(): void {
    this.reloadPage(300000);
    this.patientService.getPatients('03').then((patients) => {
      console.log('List of Patients', patients);

      if (patients.length > 0) {
      const totalPatients = patients.length;
      const qtyColums = 1;
      const qtyxColums = 9;
      //console.log('Total Patients for this request =', totalPatients);
      const qtySlides = Math.ceil(totalPatients / (qtyColums * qtyxColums));
      //console.log('Total Slides for this request =', qtySlides);
      for (let index = 0; index < qtySlides; index++) {
        this.slides.push(index)
      }
      //console.log('Length for Colums array', this.slides.length);
      for (let index = 0; index < qtyColums; index++) {
        //this.slides.push(index)
        this.colums.push(index)
      }
      //console.log('Length for QuantityxColums array', this.colums.length);
      for (let index = 0; index < qtyxColums; index++) {
        this.rows.push(index)
      }
      //console.log('Length for rows array', this.rows.length);
      // patients.forEach((patient, index) => {
        //patient.statusdescription = patient.statusdescription.toUpperCase();
        for (let i = 0; i < patients.length; i += qtyxColums) {
          let segmentPatients: Patient[] = patients.slice(i, i + qtyxColums);
          console.log('Patient Segment', segmentPatients)
          this.matrixPatients.push(segmentPatients);
      } 
      console.log('Matrix Patient', this.matrixPatients)
      }
      else{
       this.message = signal('No Hay Pacientes en Cirugia')
      }
    }).catch((error)=>{
      console.log('Catch error', error)
    });




    
  }
  

  
}

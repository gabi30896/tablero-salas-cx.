import { CUSTOM_ELEMENTS_SCHEMA, Component, inject, signal } from '@angular/core';
import { CommonModule, UpperCasePipe } from '@angular/common';
//-------------------SWIPERJS FRAMEWORK ------------------
import { register } from 'swiper/element/bundle';
// register Swiper custom elements
register();

//-------------PAGES-------------------------
import { PatientComponent } from './../../components/patient/patient.component'
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { FooterComponent } from '../../../shared/components/footer/footer.component';
import { Patient } from '../../models/patient.model';
import { Subscription, filter, interval } from 'rxjs';
import { bufferCount } from 'rxjs';
import { Router } from '@angular/router';
import { PatientService } from '../../services/patient.service';


//--------------MODELS-------------------------------

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [ PatientComponent, HeaderComponent,FooterComponent, CommonModule ],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ListComponent {
  public arrayPatients: Patient[][] = [[],[]];
  // patients2 = signal<Patient[]>([]);
  // patients3 = signal<Patient[]>([]);
  // patients4 = signal<Patient[]>([]);
  slides: number[]= new Array(1);
  colums: number[]=new Array(2)
  rows: number[]= new Array(9)
  rowsPatient = signal(9)



  private subscription: Subscription;
  private patientService = inject(PatientService);
  

  constructor(private router: Router,) {
    this.subscription = interval(3000).subscribe(() => {
      this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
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
    this.patientService.getPatients('01')
    .subscribe({
      next: (patients) => {
        // const decoder = new TextDecoder('utf-8');
        const totalPatients= patients.length
        const qtyColums =2;
        const qtyxColums =9;
        console.log('Total Patients for this request =', totalPatients);
        const qtySlides = Math.ceil(totalPatients/(qtyColums*qtyxColums))
        console.log('Total Slides for this request =', qtySlides);
        this.slides= new Array(qtySlides);
        this.colums= new Array(qtyColums)
        this.rows= new Array(qtyxColums)
        patients.forEach((patient, index) => {
          patient.statusdescription = patient.statusdescription.toUpperCase()
          const subArrayIndex = Math.floor(index / (qtyColums*qtyxColums)) % qtySlides;
          // console.log('Slide index', subArrayIndex)
          this.arrayPatients[subArrayIndex].push(patient);
          // console.log('index:',subArrayIndex,index)
          //console.log('Patients:' ,this.arrayPatients[subArrayIndex][index]);
      });
      }
      ,
      error: () => {},
    });
  }

}

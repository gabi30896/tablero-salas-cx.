import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ListComponent } from '../../pages/list/list.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patient.component.html',
  styleUrl: './patient.component.css'
})
export class PatientComponent {

  @Input({required: true}) name: string ='';
  @Input({required: true}) middlename: string ='';
  @Input({required: true}) lastname: string ='';
  @Input({required: true}) secondlastname: string ='';
  @Input({required: true}) statusdescription: string ='';
  @Input({required: true}) status: string ='';
  @Input() datestatus: string ='';


  @Output() viewPatient = new EventEmitter();


  viewPatientHandler(){
    console.log('Click to patient')
    this.viewPatient.emit('View patient from table')
  }
}

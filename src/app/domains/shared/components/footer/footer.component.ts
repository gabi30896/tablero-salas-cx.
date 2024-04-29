import { Component, Input } from '@angular/core';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  date = new Date();
  year = this.date.getFullYear()

  @Input({required: true}) headquarter: string ='';
  @Input({required: true}) phone: string ='';
  @Input({required: true}) contactEmail: string ='';

}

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
  actualDate: string = '';
  private intervalId: any;


  ngOnInit() {
    this.updateHour();
    this.intervalId = setInterval(() => {
      this.updateHour();
    }, 1000);
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private updateHour() {
    const now = new Date();
    const hours = this.pad(now.getHours());
    const minutes = this.pad(now.getMinutes());
    const seconds = this.pad(now.getSeconds());
    this.actualDate = `${hours}:${minutes}:${seconds}`;
  }

  private pad(number: number): string {
    return number < 10 ? '0' + number : number.toString();
  }

  @Input({required: true}) headquarter: string ='';
  @Input({required: true}) phone: string ='';
  @Input({required: true}) contactEmail: string ='';

}

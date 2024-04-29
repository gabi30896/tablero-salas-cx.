import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  today = this.getDate()
  ngOnChange(){
    
}


private getDate(): string {
  const date = new Date();
  const day = ('0' + date.getDate()).slice(-2); // Obtiene el día y añade un cero al principio si es necesario
  const moth = ('0' + (date.getMonth() + 1)).slice(-2); // Obtiene el mes (los meses empiezan desde 0)
  const year = date.getFullYear(); // Obtiene el año
  const hours = ('0' + date.getHours()).slice(-2); // Obtiene las horas y añade un cero al principio si es necesario
  const minutes = ('0' + date.getMinutes()).slice(-2); // Obtiene los minutos y añade un cero al principio si es necesario

  return `${day}/${moth}/${year} ${hours}:${minutes}`; // Retorna la fecha y hora formateadas
}
}

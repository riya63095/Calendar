import { Component } from '@angular/core';
import { CalendarComponent } from './calendar/calendar/calendar.component';

@Component({
  selector: 'app-root',
  imports: [CalendarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  selectedDate = new Date(2024, 12, 10);

}

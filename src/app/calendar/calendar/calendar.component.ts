import { CommonModule } from '@angular/common';
import { Component, Input, SimpleChanges } from '@angular/core';

interface CalendarCell {
  date: Date | null;
  isCurrentMonth: boolean;
  isSelected: boolean;
}

@Component({
  selector: 'app-calendar',
  imports: [CommonModule],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss'
})
export class CalendarComponent {

  @Input() date!: Date;

  monthName = '';
  year = 0;
  weeks: CalendarCell[][] = [];

  private daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['date']) {
      this.generateCalendar();
    }
  }

  get dayHeadings(): string[] {
    return this.daysOfWeek;
  }

  private generateCalendar(): void {
    const selected = new Date(this.date);

    this.monthName = selected.toLocaleString('default', { month: 'long' });
    this.year = selected.getFullYear();

    const firstDay = new Date(selected.getFullYear(), selected.getMonth(), 1);
    const lastDay = new Date(selected.getFullYear(), selected.getMonth() + 1, 0);

    const startDayIndex = firstDay.getDay();
    const totalDays = lastDay.getDate();

    const cells: CalendarCell[] = [];

    // Fill empty cells before the 1st
    for (let i = 0; i < startDayIndex; i++) {
      cells.push({ date: null, isCurrentMonth: false, isSelected: false });
    }

    // Fill actual dates
    for (let d = 1; d <= totalDays; d++) {
      const thisDate = new Date(selected.getFullYear(), selected.getMonth(), d);
      cells.push({
        date: thisDate,
        isCurrentMonth: true,
        isSelected: d === selected.getDate(),
      });
    }

    // Convert to rows of 7
    this.weeks = [];
    for (let i = 0; i < cells.length; i += 7) {
      this.weeks.push(cells.slice(i, i + 7));
    }
  }
}

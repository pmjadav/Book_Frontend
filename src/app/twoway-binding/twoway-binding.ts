import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-twoway-binding',
  imports: [FormsModule],
  // templateUrl: './twoway-binding.html',
  template: `
    <input [(ngModel)]="username" placeholder="Enter your name">
    <input [value]="department" (input)="onInput($event)">
    <p>Hello, {{ username }}!</p>
    <p>Department: {{ department }}</p>
  `,
  styleUrl: './twoway-binding.css'
})
export class TwowayBinding {
  username = 'Angular Developer';
  department = 'Computer Engineering';
  onInput(event: Event) {
    this.department = (event.target as HTMLInputElement).value;
  }
}

import { NgClass } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-event-binding',
  imports: [NgClass],
  // templateUrl: './event-binding.html',
  template: `
    <h1 [class]="textClass">{{title}}</h1>
    <button (click)="changeTitle()">Change Title</button>
    <button (click)="changeColor()">Change Color</button>
    <h2 [class.red-text]="isRed">Hello</h2>
    <p [class]="textClass">Hello</p>

    <p [ngClass]="{
        'red-text': isRed,
        'bold-text': isBold,
        'underline-text': isUnderlined
      }">
      Styled Text
    </p>
  `,
  // styleUrl: './event-binding.css'
  styles: `
    .red-text  { color: red;  }
    .blue-text { color: blue; }
    .bold-text { font-weight: bold}
    .underline-text { text-decoration: underline }
  `
})
export class EventBinding {
  title = 'Demo Application';
  textClass = 'blue-text';
  isRed = true;
  isBold = true;
  isUnderlined = true;
  changeTitle() {
    this.title = 'Learn Angular 20'
  }
  changeColor() {
    this.textClass = this.textClass === 'red-text' ? 'blue-text' : 'red-text';
  }
}

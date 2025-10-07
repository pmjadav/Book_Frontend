import { Component, output } from '@angular/core';

@Component({
  selector: 'app-child-event',
  imports: [],
  // templateUrl: './child-event.html',
  template: `
    <button (click)="incrementCount()">Increment</button>
  `,
  styleUrl: './child-event.css'
})
export class ChildEvent {
  count = 0;
  incrementCountEvent = output<number>();

  incrementCount() {
    this.count++;
    this.incrementCountEvent.emit(this.count);
  }
}

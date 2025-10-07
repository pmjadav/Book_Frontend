import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  // templateUrl: './signal.html',
  template: `
    <h2>Count: {{ count() }}</h2>
    <button (click)="increment()">+</button>
    <!-- <p><input type="text" value=""></p> -->
  `,
  // styleUrl: './signal.css'
})
export class Signal {
  count = signal(0); // create a signal with initial value 0
  increment() {
    this.count.update(v => v + 1);
  }
}





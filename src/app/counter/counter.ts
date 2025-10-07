import { Component, signal, computed, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-counter',
  imports: [FormsModule],
  // templateUrl: './counter.html',
  template: `
    <h1>Angular Signals Example</h1>

    <p>{{ countLabel() }}</p>

    <button (click)="increment()">Increment</button>

    <div style="margin-top: 1rem;">
      <input type="number" [(ngModel)]="inputValue" placeholder="Set count" />
      <button (click)="setCount()">Set Count</button>
    </div>
  `
  // styleUrl: './counter.css'
})
export class Counter {
// Signal to store the count
  count = signal(0);

  // Computed signal for derived value
  countLabel = computed(() => `count : ${this.count()}`);

  // Local input binding
  inputValue: number = 0;

  constructor() {
    // Effect that reacts to count changes
    effect(() => {
      console.log('Count changed to:', this.count());
    });
  }

  // Increment count by 1
  increment() {
    this.count.update(c => c + 1);
  }

  // Set count from input value
  setCount() {
    this.count.set(this.inputValue);
  }
}

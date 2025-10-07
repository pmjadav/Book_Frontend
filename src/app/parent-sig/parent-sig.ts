import { Component, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChildSig } from '../child-sig/child-sig';
import { count } from '../count.store';

@Component({
  selector: 'app-parent-sig',
  standalone: true,
  imports: [ChildSig, FormsModule],
  template: `
    <h1>Parent Component</h1>

    <app-child-sig></app-child-sig>

    <input type="number" [(ngModel)]="inputValue" placeholder="Set count" />
    <button (click)="setCount()">Set Count from Parent</button>

    <p>Parent sees count: {{ count() }}</p>
  `
})
export class ParentSig {
  inputValue = 0;
  count = count; // use shared signal

  constructor() {
    effect(() => {
      console.log('Count changed:', this.count());
    });
  }

  setCount() {
    this.count.set(this.inputValue);
  }
}

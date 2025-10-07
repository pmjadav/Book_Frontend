import { Component } from '@angular/core';
import { count } from '../count.store';

@Component({
  selector: 'app-child-sig',
  standalone: true,
  template: `
    <h2>Child Component</h2>
    <button (click)="increment()">Increment from Child</button>
    <p>Child sees count: {{ count() }}</p>
  `
})
export class ChildSig {
  count = count; // same shared signal

  increment() {
    this.count.update(c => c + 1);
  }
}

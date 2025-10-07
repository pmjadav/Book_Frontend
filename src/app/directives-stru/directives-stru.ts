import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directives-stru',
  // templateUrl: './directives-stru.html',
  imports: [CommonModule],
  template: `
    @if (isLoggedIn) {
      <p>Welcome back, user!</p>
    } @else {
      <p>Please log in.</p>
    }
    <ul>
    @for (product of products; track product.id) {
      <li>{{ product.name }}</li>
    }
    </ul>
    @switch (user.role) {
      @case ('admin') {
        <p>You have admin rights.</p>
      }
      @case ('editor') {
        <p>You can edit content.</p>
      }
      @default {
        <p>Read-only access.</p>
      }
    }
    <div *ngIf="isLoggedIn; else loginBlock">
      <p>Welcome back, user!</p>
    </div>

    <ng-template #loginBlock>
      <p>Please log in.</p>
    </ng-template>

    <ul>
      <li *ngFor="let product of products; index as i">
        {{ i }}: {{ product.name }}
      </li>
    </ul>
    <div [ngSwitch]="user.role">
      <p *ngSwitchCase="'admin'">You have admin rights.</p>
      <p *ngSwitchCase="'editor'">You can edit content.</p>
      <p *ngSwitchDefault>Read-only access.</p>
    </div>

  `,
  styleUrl: './directives-stru.css'
})
export class DirectivesStru {
  isLoggedIn = false;
  products = [{ id: 1, name: 'Laptop' }, { id: 2, name: 'Printer' }, { id: 3, name: 'Scanner' }]
  user = { name: 'John', role: 'editor' }
}

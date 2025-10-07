import { Component } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  imports: [Child],
  // templateUrl: './parent.html',
  // template:`
  //   <h1>Parent Component</h1>
  //   <app-child [userName]="empName" />
  // `,
  template: `
    <h1>Parent Component</h1>
    <app-child (messageEvent)="receiveMessage($event)"></app-child>

    <p>Message from Child: {{ message }}</p>
  `,
  // styleUrl: './parent.css'
})
export class Parent {
  empName = "John"; // Value passed to child
  message = '';

  receiveMessage(msg: string) {
    this.message = msg;
  }
}
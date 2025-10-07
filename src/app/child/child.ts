// import { Component, Input } from '@angular/core';
import { Component, Output, EventEmitter, Input } from '@angular/core';
@Component({
  selector: 'app-child',
  imports: [],
  // templateUrl: './child.html',
  // template: `<h2>Hello {{ userName }}</h2>`,
  template: `
  <button (click)="sendMessage()">Send Message to Parent</button>
  `,
  // styleUrl: './child.css'
})
export class Child {
  @Input() userName = ''; // receives value from Parent
  @Output() messageEvent = new EventEmitter<string>();

  sendMessage() {
    this.messageEvent.emit("Hello from Child!");
  }
}

import { Component, inject } from '@angular/core';
import { LoggerService } from '../services/logger-service';

@Component({
  selector: 'app-home',
  imports: [],
  // templateUrl: './home.html',
  template: `<h2>Welcome to the Home Page!</h2>`,
  //   <button (click)="log()">Log Message</button>
  // `,
  styleUrl: './home.css',
  providers: [LoggerService]
})
export class Home {
  // inject service without constructor
  private logger = inject(LoggerService);

  log() {
    this.logger.log('Hello from HomeComponent!');
  }
}

import { Component, signal, input } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  // templateUrl: './user.html',
  template: `
    <p>User's name is {{user_name()}}</p>
    <p>User's designation is {{designation()}}</p>
  `,
  styleUrl: './user.css'
})
export class User {
  user_name = input<string>();
  designation = input<string>();
}

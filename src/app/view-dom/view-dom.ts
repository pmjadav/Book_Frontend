import { Component } from '@angular/core';

@Component({
  selector: 'app-view-dom',
  imports: [],
  // templateUrl: './view-dom.html',
  template:`
    <h2>View DOM Example</h2>   <!-- View DOM -->
    <ng-content> </ng-content>  <!-- placeholder for Content DOM -->
    <h2>Footer Section</h2>     <!-- View DOM -->
  `,
  styleUrl: './view-dom.css'
})
export class ViewDom {

}

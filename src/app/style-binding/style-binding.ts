import { Component } from '@angular/core';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-style-binding',
  imports: [NgStyle], // Required for 'ngStyle'
  // templateUrl: './style-binding.html',
  template: `
    <h2 [style.color]="'blue'">Hello Angular</h2>
    <h2 [style.color]="color">Hello Angular</h2>
    <div [style.font-size.px]="20">Large Text</div>
    <p [style.background-color]="isError ? 'red' : 'lightgreen'">Status Message </p>
    <p [ngStyle]="myStyles">Styled with ngStyle</p>

    <h2 [style.color]="titleColor">Angular Style Binding</h2>
    <button (click)="toggle()">Toggle Color</button>
  `,

  styleUrl: './style-binding.css'
})
export class StyleBinding {
  color = 'green';
  isError = true;
  myStyles = {
    'color': 'brown',
    'background-color': 'skyblue',
    'font-size.px': 18
  };
  titleColor = 'blue';

  toggle() {
    this.titleColor = this.titleColor === 'blue' ? 'red' : 'blue';
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-product',
  imports: [],
  // templateUrl: './product.html',
  template: `
  <h2>{{ productName }}</h2>
  <p>Price: {{ productPrice }}</p>
  <!-- <button [disabled]="!isFormValid">Submit</button>
  <div [class.active]="isActive">Active User</div>
  <p [style.color]="isError ? 'red' : 'green'">
    {{ message }}
  </p>
  <input [value]="userName"> -->
  <div>
    <img [src]="isSmall ? '/images/flower_sm.jpeg' : '/images/flower.jpeg'">
     <!-- <img [src]="imageUrl" width="200" height="150"> -->
  </div>  
  `,
  // styleUrl: './product.css'
  styles: `.active {
    background-color: yellow;
    font-weight: bold;
    border: 2px solid orange;
   }`
})
export class Product {
  productName = 'Laptop';
  productPrice = 50000;
  // imageUrl = '/images/laptop.png'; // 'images' folder is in 'public' folder
  imageUrl = '/images/flower_sm.jpeg'
  isFormValid = false;
  isActive = true;
  isError = true;
  message = "Internal Server Error";
  userName = "PMJ"
  isSmall = false;
}

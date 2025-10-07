import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { User } from "./user/user";
import { ChildEvent } from './child-event/child-event';
import { Comments } from './comments/comments';
import { CommonModule } from '@angular/common';
import { CapitalizePipe } from "./pipe/capitalize-pipe";
import { Product } from "./product/product";
import { StyleBinding } from "./style-binding/style-binding";
import { DirectivesStru } from "./directives-stru/directives-stru";
import { TwowayBinding } from "./twoway-binding/twoway-binding";
import { BookList } from './book-list/book-list';
import { Parent } from "./parent/parent";
import { Signal } from "./signal/signal";
import { Counter } from "./counter/counter";
import { ParentSig } from "./parent-sig/parent-sig";
import { EventBinding } from "./event-binding/event-binding";
import { Home } from "./home/home";
import { ViewDom } from "./view-dom/view-dom";
import { Card } from "./card/card";
import { LoginFormTemplate } from "./login-form-template/login-form-template";
import { LoginFormReactive } from "./login-form-reactive/login-form-reactive";
import { ObservableEx } from "./observable-ex/observable-ex";
import { HttpTest } from "./http-test/http-test";
import { BookDisplay } from "./book-display/book-display";

@Component({
  selector: 'app-root',
  // imports: [CommonModule, CapitalizePipe, Product, StyleBinding, DirectivesStru], //[RouterOutlet, RouterLink, RouterLinkActive], //[User, ChildEvent, Comments], //[RouterOutlet],
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, Parent, Signal, Counter, ParentSig, CapitalizePipe, Product, EventBinding, TwowayBinding, DirectivesStru, Home, ViewDom, Card, BookList, StyleBinding, LoginFormTemplate, LoginFormReactive, ObservableEx, HttpTest, BookDisplay],
  //[BookList]
  // templateUrl: './app.html',
  // template: `<h1>{{title }}</h1>
  //     {{ department | uppercase }}
  //     <div>{{today | date}}</div>
  // `,
  // template: `
  //   <app-user user_name="PMJ" designation="Assoc. Prof."></app-user>
  //   <app-child-event (incrementCountEvent) = "updateCountDown($event)" />
  //   <ul>
  //     @for (item of items; track $index) {
  //       <li>{{item}}</li>
  //     }@empty {
  //       <li>No Items</li>
  //     }
  //   </ul>
  //   <comments />
  // `,
  // styleUrl: './app.css',
  // template: `<app-product />`
  // template:`
  //   <h1>Angular 20 Routing Example</h1>
  //   <nav>
  //     <a routerLink="" 
  //        routerLinkActive="active-link" 
  //        [routerLinkActiveOptions]="{ exact: true }">Home</a> |
  //     <a routerLink="about" 
  //        routerLinkActive="active-link">About</a>
  //   </nav>
  //   <router-outlet></router-outlet>
  // `,
  // template: ` <h2>{{ 'angular' | capitalize }}</h2> `,
  // template: `
  // <h1>This is a app root component</h1>
  // template: `
  //   <nav>
  //     <a routerLink="/books" class="btn btn-outline-primary me-2">Books</a> |
  //     <a routerLink="/add" class="btn btn-outline-success">Add Book</a>
  //   </nav>
  //   <hr />
  //   <router-outlet></router-outlet>
  // `,  
  // styles: `
  //   h1 {
  //     color: blue;
  //   }
  //   `,
    //  template:`   <app-parent />     `,
    // template:`      <app-signal></app-signal>    `
    // template: ` <app-counter /> `
    // template: ` <app-parent-sig />`
    // templateUrl: './app.html',
    // template: ` {{title}}`,
    // template: `
    //     <h1>Hello Angular!</h1>
    //     <h2>{{title }}</h2>
    //     <h3>{{ 2 + 5 }}</h3>
    //     <h3> {{ sayHello() }} </h3>
    //     <h1>
    //       {{ title | uppercase}}
    //     </h1>
    //     <h1>{{ title | capitalize }}  </h1>
    // `,
    template: ` <app-book-display />    `,
    // template: `
    //   <app-view-dom>
    //     <h3>Projected Content</h3>
    //   </app-view-dom>
    // `,
    // template:`
    //   <app-card>
    //     <p #projectedParagraph>Projected content from Parent!</p>
    //   </app-card>
    // `,
    // template: `
    //   <app-parent> 
    //     <h2>Some data</h2>
    //   </app-parent>
    // `,
    // template: ` <app-parent />`,
    // styles: `
    //   h1 { color: 'blue '}
    // `
})
export class App {
  title = 'hello Angular 20';
  // changeTitle() {
  //   this.title = 'Learn Angular 20'
  // }  
  sayHello() {
    return `Welcome to, ${this.title}!`;
  }

  // items = new Array();

  // updateCountDown(count: number) {
  //   this.items.push(count);
  // }
  department = 'computer engineering';
  today = new Date();
  amount = 12345.6789;
// 
}
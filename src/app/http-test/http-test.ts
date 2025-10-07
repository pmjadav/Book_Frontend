import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { map, Observable } from 'rxjs';

interface IPost {
  id?: number,
  userId: number,
  title: string,
  body: string
}

@Component({
  selector: 'app-http-test',
  imports: [AsyncPipe],
  // templateUrl: './http-test.html',
  // styleUrl: './http-test.css',
  template: `
    <button (click)="fetchPosts()">Load Posts</button>
    <ul>
      @for(post of posts$ | async ; track post.id) {
        <li>User Id: {{ post.userId }}, Id: {{ post.id}}, Title: {{ post.title}}</li>
      }      
    </ul>
  `
})
export class HttpTest {
  private http = inject(HttpClient);
  posts$!: Observable<IPost[]>; 

  fetchPosts() {
    // this.posts$ = this.http.get<IPost[]>('https://jsonplaceholder.typicode.com/posts');      

    this.posts$ = this.http.get<IPost[]>('https://jsonplaceholder.typicode.com/posts').pipe(
      // only take first 5 posts
      map(posts => posts.slice(0, 5)),

      // make titles uppercase
      map(posts => posts.map(post => ({
        ...post,
        title: post.title.toUpperCase()
      }))),

      // filter by userId = 1
      map(posts => posts.filter(post => post.userId === 1))
    );
  }
}

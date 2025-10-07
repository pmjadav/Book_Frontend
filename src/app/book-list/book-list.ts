import { Component } from '@angular/core';
import { Book } from '../models/book';
import { BookService } from '../services/book-service';

@Component({
  selector: 'app-book-list',
  imports: [],
  // templateUrl: './book-list.html',
  template: `
    <h2>Book List</h2>
    <ul>
      @for (book of books; track book.id) {
        <li>
          {{ book.id }} - {{ book.title }} ({{ book.author }})
        </li>
      }
    </ul>
  `,
  styleUrl: './book-list.css'
})
export class BookList {
  books: Book[];

  constructor(private bookService: BookService) {
    this.books = this.bookService.getBooks();
  }  
}

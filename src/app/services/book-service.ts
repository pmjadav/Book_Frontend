import { Injectable } from '@angular/core';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root'
})

export class BookService {
  constructor() { }

  private books: Book[] = [
    { id: '1', title: 'Angular Essentials', author: 'John Doe' },
    { id: '2', title: 'Learning TypeScript', author: 'Jane Smith' },
    { id: '3', title: 'Clean Code', author: 'Robert C. Martin' }
  ];

  // Get all books
  getBooks(): Book[] {
    return this.books;
  }
}

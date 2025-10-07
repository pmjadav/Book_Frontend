import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { BookApi } from '../services/book-api';
import { Book } from '../models/book2';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-display',
  imports: [CommonModule, FormsModule],
  templateUrl: './book-display.html',
  styleUrl: './book-display.css'
})
export class BookDisplay implements OnInit {
  books: Book[] = [];
  currentBook: Book = this.getEmptyBook();

  constructor(private bookApi: BookApi, private cdr:ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadBooks();
  }

  getEmptyBook(): Book {
    return { title: '', author: '', genres: [], year: 0, price: 0, stock: 0, ratings: [] };
  }

  loadBooks() {
    this.bookApi.getBooks().subscribe(data => {
      this.books = [...data];
      this.cdr.markForCheck();
    });
  }

  editBook(book: Book) {    
    this.currentBook = { ...book }; // clone book 
  }

  deleteBook(id: string) {
    if (confirm('Are you sure?')) {
      this.bookApi.deleteBook(id).subscribe(() => {
        this.loadBooks();
      });
    }
  }

  saveBook() {
    if (this.currentBook._id) {
      this.bookApi.updateBook(this.currentBook._id, this.currentBook)
        .subscribe(() => { this.loadBooks(); this.resetForm(); });
    } else {
      this.bookApi.addBook(this.currentBook)
        .subscribe(() => { this.loadBooks(); this.resetForm();
        });
    }
  }

  resetForm() {
    this.currentBook = this.getEmptyBook();
  }

  updateGenres(event: Event) {
    const input = event.target as HTMLInputElement;
    this.currentBook.genres = input.value.split(',').map(g => g.trim());
  }

  updateRatings(event: Event) {
    const input = event.target as HTMLInputElement;
    this.currentBook.ratings = input.value.split(',').map(n => Number(n.trim()));
  }
}


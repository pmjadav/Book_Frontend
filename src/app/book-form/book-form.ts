import { Component, OnInit } from '@angular/core';
import { BookApi } from '../services/book-api';
import { Book } from '../models/book2';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-form',
  imports: [FormsModule],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css'
})
export class BookForm implements OnInit {
book: Book = { title: '', author: '', genres: [], year: 0, price: 0, stock: 0, ratings: [] };
  id: string | null = null;

  constructor(private bookApi: BookApi, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.bookApi.getBook(this.id).subscribe(data => this.book = data);
    }
  }

  saveBook() {
    if (this.id) {
      this.bookApi.updateBook(this.id, this.book).subscribe(() => this.router.navigate(['/books']));
    } else {
      this.bookApi.addBook(this.book).subscribe(() => this.router.navigate(['/books']));
    }
  }

  updateRatings(event: Event) {
    const input = event.target as HTMLInputElement;
    this.book.ratings = input.value.split(',').map(n => Number(n.trim()));
  }

  updateGenres(event: Event) {
    const input = event.target as HTMLInputElement;
    this.book.genres = input.value.split(',').map(g => g.trim());
  }


}


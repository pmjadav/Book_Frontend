import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-observable-ex',
  imports: [],
  templateUrl: './observable-ex.html',
  styleUrl: './observable-ex.css'
})
export class ObservableEx {
  constructor() {
    const obs$ = new Observable<string>(observer => {
      setTimeout( () => {
        observer.next('Hello');      // emit value
        observer.next('Angular 20'); // emit another value
        observer.complete();          // complete the stream
      }, 5000)
    });

    // Subscribe to get values
    obs$.subscribe({
      next: value => console.log('Next:', value),
      error: err => console.error('Error:', err),
      complete: () => console.log('Completed')
    });
  }
}

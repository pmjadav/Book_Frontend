import { 
  Component, ContentChild, ViewChild, AfterViewInit, AfterContentInit, ElementRef 
} from '@angular/core';

@Component({
  selector: 'app-card',
  template: `
    <h2 #titleRef>Card Title</h2> <!-- View DOM -->
    <ng-content></ng-content>     <!-- Content DOM -->
  `
})
export class Card implements AfterViewInit, AfterContentInit {
  // Access View DOM (inside this template)
  @ViewChild('titleRef') titleElement!: ElementRef;

  // Access projected content (from parent)
  @ContentChild('projectedParagraph') projectedElement!: ElementRef;

  ngAfterViewInit() {
    console.log('ViewChild:', this.titleElement.nativeElement.textContent);
  }

  ngAfterContentInit() {
    console.log('ContentChild:', this.projectedElement.nativeElement.textContent);
  }
}

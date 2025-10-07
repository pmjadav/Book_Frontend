import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObservableEx } from './observable-ex';

describe('ObservableEx', () => {
  let component: ObservableEx;
  let fixture: ComponentFixture<ObservableEx>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObservableEx]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObservableEx);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

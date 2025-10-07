import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDom } from './view-dom';

describe('ViewDom', () => {
  let component: ViewDom;
  let fixture: ComponentFixture<ViewDom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewDom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewDom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

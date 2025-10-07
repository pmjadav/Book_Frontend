import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildEvent } from './child-event';

describe('ChildEvent', () => {
  let component: ChildEvent;
  let fixture: ComponentFixture<ChildEvent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildEvent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildEvent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

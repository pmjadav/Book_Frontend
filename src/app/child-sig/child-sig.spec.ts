import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildSig } from './child-sig';

describe('ChildSig', () => {
  let component: ChildSig;
  let fixture: ComponentFixture<ChildSig>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildSig]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildSig);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

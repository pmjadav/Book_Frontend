import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentSig } from './parent-sig';

describe('ParentSig', () => {
  let component: ParentSig;
  let fixture: ComponentFixture<ParentSig>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentSig]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParentSig);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

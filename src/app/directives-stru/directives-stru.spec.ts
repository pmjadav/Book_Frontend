import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectivesStru } from './directives-stru';

describe('DirectivesStru', () => {
  let component: DirectivesStru;
  let fixture: ComponentFixture<DirectivesStru>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectivesStru]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DirectivesStru);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

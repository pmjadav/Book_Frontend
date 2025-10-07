import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginFormReactive } from './login-form-reactive';

describe('LoginFormReactive', () => {
  let component: LoginFormReactive;
  let fixture: ComponentFixture<LoginFormReactive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginFormReactive]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginFormReactive);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

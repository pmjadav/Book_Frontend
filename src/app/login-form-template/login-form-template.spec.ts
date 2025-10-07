import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginFormTemplate } from './login-form-template';

describe('LoginFormTemplate', () => {
  let component: LoginFormTemplate;
  let fixture: ComponentFixture<LoginFormTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginFormTemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginFormTemplate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

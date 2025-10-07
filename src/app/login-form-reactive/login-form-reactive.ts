import { NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-login-form-reactive',
  imports: [ReactiveFormsModule], //, NgClass],
  templateUrl: './login-form-reactive.html',
  styleUrl: './login-form-reactive.css'
})
export class LoginFormReactive {
  private fb = inject(FormBuilder);
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });
  onSubmit() {
    console.log(this.loginForm.value);
  }
  get email() {
    return this.loginForm.get('email');
  }
  get password() {
    return this.loginForm.get('password');
  }
}

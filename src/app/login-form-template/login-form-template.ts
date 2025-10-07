import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-form-template',
  imports: [FormsModule],
  templateUrl: './login-form-template.html',
  styleUrl: './login-form-template.css'
})
export class LoginFormTemplate {
  onSubmit(form: any) {
    console.log('Form submitted:', form.value);
    console.log('Email ID:', form.value.email);
    console.log('Password:', form.value.password);
  }
}

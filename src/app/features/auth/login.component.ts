import { Component } from '@angular/core';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
  <form class="max-w-md mx-auto mt-10 space-y-4" (ngSubmit)="submit()">
    <input [formControl]="email" type="email" placeholder="Email" class="w-full p-2 rounded text-black" />
    <button class="bg-blue-500 text-white px-4 py-2 rounded" type="submit">Login</button>
  </form>
  `
})
export class LoginComponent {
  email = new FormControl('', { nonNullable: true, validators: [Validators.email] });
  constructor(private auth: AuthService) {}
  submit() {
    if (this.email.valid) {
      this.auth.login(this.email.value).subscribe();
    }
  }
}

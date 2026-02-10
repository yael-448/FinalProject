import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth';
import { CartService } from '../../../services/cart';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  loginData = { email: '', password: '' };

  constructor(
    private authService: AuthService, 
    private router: Router,
    private cartService: CartService
  ) {}

  onSubmit() {
    this.authService.login(this.loginData).subscribe({
      next: (res) => {
        console.log('Login Successful, refreshing cart...');
        
        // קוראים לרענון הסל ומחכים לתשובה מהשרת
        this.cartService.refreshCart().subscribe({
          next: () => {
            console.log('Cart updated, navigating to gifts');
            this.router.navigate(['/gifts']);
          },
          error: () => {
            console.log('Sending request to server now...');
this.cartService.refreshCart().subscribe(res => console.log('Server responded with:', res));
            // גם אם הסל נכשל, עדיין נעבור דף כדי לא לתקוע את המשתמש
            this.router.navigate(['/gifts']);
          }
        });
      },
      error: (err) => {
        alert('שגיאה בהתחברות: אימייל או סיסמה לא נכונים');
      }
    });
  }
}
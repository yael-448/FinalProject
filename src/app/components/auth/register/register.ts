import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth';
import { Router, RouterModule } from '@angular/router'; // הוספת RouterModule
import { UserDTO } from '../../../Models/userDTO';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], // הוספת RouterModule כאן
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  userData: UserDTO = {
    name: '',
    phone: '',
    email: '',
    password: ''
  };

  constructor(private authService: AuthService, private router: Router) {}

  onRegister() {
    this.authService.register(this.userData).subscribe({
      next: (res) => {
        alert('נרשמת בהצלחה!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
        alert('שגיאה ברישום. וודא שהנתונים תקינים (מייל תקין, סיסמה וכו\')');
      }
    });
  }
}
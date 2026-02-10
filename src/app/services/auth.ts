import { HttpClient } from '@angular/common/http';
import { Injectable, signal, Injector } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { UserDTO } from '../Models/userDTO';
import { jwtDecode } from 'jwt-decode';
import { CartService } from './cart';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://localhost:7127/api/User';
  
  // ה-Signal שכולל עכשיו גם ID וגם שם
  currentUser = signal<{ name: string, id?: number } | null>(null);

  constructor(private http: HttpClient, private cartService: CartService) {
    this.extractUserFromToken();
  }

  login(credentials: any): Observable<any> {
    const dataToSend = {
      Email: credentials.email,
      PasswordHash: credentials.password
    };
    return this.http.post(this.apiUrl + '/login', dataToSend).pipe(
      tap((response: any) => {
        if (response.token) {
          localStorage.setItem('token', response.token);
          this.extractUserFromToken();
          // הריצה לסל קורית כאן ברגע שיש טוקן ו-ID
          this.cartService.refreshCart().subscribe();
        }
      })
    );
  }

  private extractUserFromToken() {
  const token = localStorage.getItem('token');
  if (!token) {
    this.currentUser.set(null);
    return;
  }

  try {
    const decoded: any = jwtDecode(token);
    console.log('Decoded Token:', decoded); // זה יעזור לנו לראות מה באמת יש בפנים ב-Console

    // בדיקה של כל השמות האפשריים שה-ID יכול להופיע בהם בטוקן
    const userId = decoded['id'] || 
                   decoded['userId'] || 
                   decoded['nameid'] || 
                   decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
    
    const nameToShow = decoded['given_name'] || 
                       decoded['name'] || 
                       decoded['unique_name']?.split('@')[0] || 
                       'אורח';

    if (userId) {
      this.currentUser.set({ 
        name: nameToShow, 
        id: Number(userId) 
      });
      console.log('User set successfully with ID:', userId);
    } else {
      console.error('Token found but no ID extracted!');
      this.currentUser.set({ name: nameToShow }); // מגדיר שם בלי ID
    }
  } catch (error) {
    console.error('Error decoding token:', error);
    this.currentUser.set(null);
  }

  }
  logout() {
    localStorage.removeItem('token');
    this.currentUser.set(null);
    this.cartService.clearCart();
  }

  // שאר הפונקציות (isManager, register...)
  isManager(): boolean {
    const token = localStorage.getItem('token');
    if (!token) return false;
    try {
      const decoded: any = jwtDecode(token);
      const role = decoded['role'] || decoded['Role'] || decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
      return role === 'manager' || role === 'Manager';
    } catch { return false; }
  }

  register(userData: UserDTO): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }
}
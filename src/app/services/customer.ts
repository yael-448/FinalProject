import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  
  // ודאי שהכתובת תואמת לקונטרולר הרכישות/סל בשרת שלך
  private apiUrl = 'https://localhost:7127/api/Cart'; 

  /**
   * הוספת מתנה לסל עבור המשתמש המחובר
   * @param giftId מזהה המתנה
   */
  addToCartForCurrentUser(giftId: number): Observable<any> {
    // אם השרת שלך מצפה לאובייקט עם GiftId ו-UserId:
    const userId = this.getUserIdFromToken();
    
    const cartItem = {
      giftId: giftId,
      userId: userId // השרת בדרך כלל מעדיף לקבל את זה מהטוקן, אבל הוספתי ליתר ביטחון
    };

    return this.http.post(`${this.apiUrl}/add`, cartItem);
  }

  /**
   * שליפת כל הפריטים בסל של המשתמש הנוכחי
   */
  getCartItems(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/my-cart`);
  }

  /**
   * הסרת פריט מהסל
   */
  removeFromCart(cartItemId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/remove/${cartItemId}`);
  }

  /**
   * פונקציית עזר לחילוץ ה-ID של המשתמש מהטוקן השמור
   */
  private getUserIdFromToken(): number | null {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
      const decoded: any = jwtDecode(token);
      // ב-ASP.NET השדה של ה-ID נקרא לעיתים 'nameid' או 'sub'
      const userId = decoded['nameid'] || decoded['sub'] || decoded['id'];
      return userId ? Number(userId) : null;
    } catch (error) {
      return null;
    }
  }
}
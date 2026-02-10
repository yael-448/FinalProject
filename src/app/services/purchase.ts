import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { CartService } from './cart';

@Injectable({
  providedIn: 'root'
})
export class PurchaseService {
  private http = inject(HttpClient);
  private cartService = inject(CartService);
  
  private readonly apiUrl = 'https://localhost:7127/api/Purchase';

  /**
   * יצירת רכישה חדשה (Checkout)
   * מעביר את הסל ממצב "טיוטה" לרכישה סופית.
   */
  createPurchase(cartId: number, userId: number): Observable<any> {
    // שליחת הנתונים בתוך ה-Body כאובייקט JSON, בדיוק כמו ה-DTO בשרת
    const purchaseRequest = { cartId, userId };
    
    return this.http.post<any>(this.apiUrl, purchaseRequest).pipe(
      tap(() => {
        // ניקוי הסל באפליקציה רק לאחר שהשרת אישר את הרכישה
        this.cartService.clearCart();
      })
    );
  }

  /**
   * הבאת היסטוריית רכישות למשתמש
   * משמש את הלקוח לצפייה ב"מתנות שרכשתי"
   */
  getUserPurchases(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/user/${userId}`);
  }

  /**
   * שליפת כל הרכישות במערכת - למנהל בלבד
   * דרישת פרויקט: צפייה ברכישות עבור כל מתנה ופרטי הרוכשים
   */
  getAllPurchases(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  /**
   * בדיקה אם כבר קיימת רכישה לסל מסוים
   */
  getPurchaseStatus(cartId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/cart/${cartId}`);
  }
}
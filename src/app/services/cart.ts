import { Injectable, Injector } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, of } from 'rxjs';
import { Cart } from '../Models/cartModel';
import { CartItem } from '../Models/cartItem';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'https://localhost:7127/api/Cart';
  private cartItemsCount = new BehaviorSubject<number>(0);
  cartCount$ = this.cartItemsCount.asObservable();
  private cartData = new BehaviorSubject<Cart | null>(null);
  cart$ = this.cartData.asObservable();

  constructor(private http: HttpClient, private injector: Injector) { }

  // מנקה את הסל (לשימוש בלוג-אאוט)
  clearCart() {
    this.cartData.next(null);
    this.cartItemsCount.next(0);
  }

  resetCart() {
    this.clearCart();
  }

  // רענון הסל - הקריטי ביותר ללוגין
  refreshCart(): Observable<Cart | null> {
    const authService = this.injector.get(AuthService);
    const user = authService.currentUser() as any; // שימוש ב-any פותר את שגיאות ה-ID
    
    const userId = user?.id || user?.userId;

    if (userId) {
      return this.http.get<Cart>(`${this.apiUrl}/user/${userId}`).pipe(
        tap(cart => {
          this.cartData.next(cart);
          this.updateCount(cart?.items);
        })
      );
    }
    this.clearCart();
    return of(null);
  }

  getCart(userId: number): Observable<Cart> {
    if (!userId) {
      this.clearCart();
      return of({ items: [] } as any);
    }
    return this.http.get<Cart>(`${this.apiUrl}/user/${userId}`).pipe(
      tap(cart => {
        this.cartData.next(cart);
        this.updateCount(cart?.items);
      })
    );
  }

  addToCart(giftId: number, quantity: number = 1, userId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/user/${userId}/items`, { giftId, quantity }).pipe(
      tap(() => this.refreshCart().subscribe())
    );
  }

  // הפונקציה שהייתה חסרה בשגיאות שלך!
updateQuantity(itemId: number, quantity: number, userId: number): Observable<any> {
  // הכתובת: /api/Cart/item/{id}?userId={userId}
  // שימי לב: item ביחיד, וה-userId הוא query parameter
  const url = `${this.apiUrl}/item/${itemId}?userId=${userId}`;
  
  return this.http.put(url, { quantity }).pipe(
    tap(() => this.refreshCart().subscribe())
  );
}
  // הפונקציה שהייתה חסרה בשגיאות שלך!
 removeItem(itemId: number, userId: number): Observable<any> {
  const url = `${this.apiUrl}/item/${itemId}?userId=${userId}`;
  
  return this.http.delete(url).pipe(
    tap(() => this.refreshCart().subscribe())
  );
}

  private updateCount(items: CartItem[] = []) {
    const count = items ? items.reduce((acc, item) => acc + (item.quantity || 0), 0) : 0;
    this.cartItemsCount.next(count);
  }
}
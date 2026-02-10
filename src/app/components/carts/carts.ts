// import { Component, OnInit, OnDestroy } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { CartService } from '../../services/cart';
// import { Cart } from '../../Models/cartModel';
// import { CartItem } from '../../Models/cartItem';
// import { RouterModule, Router } from '@angular/router'; 
// import { Subscription } from 'rxjs';
// import { AuthService } from '../../services/auth';
// import { PurchaseService } from '../../services/purchase';

// @Component({
//   selector: 'app-carts',
//   standalone: true,
//   imports: [CommonModule, RouterModule],
//   templateUrl: './carts.html',
//   styleUrls: ['./carts.css']
// })
// export class CartsComponent implements OnInit, OnDestroy {
//   cart: Cart | null = null;
//   userId: number | null = null;
//   private cartSubscription?: Subscription;

//   constructor(
//     private cartService: CartService, 
//     private auth: AuthService, 
//     private purchaseService: PurchaseService,
//     private router: Router 
//   ) { }

//   ngOnInit(): void {
//     const user = this.auth.currentUser();
//     if (user) {
//       this.userId = (user as any).id || (user as any).userId;
//     }

//     this.cartSubscription = this.cartService.cart$.subscribe(cartData => {
//       this.cart = cartData;
//     });

//     if (this.userId) {
//       this.cartService.getCart(this.userId).subscribe();
//     }
//   }

//   checkout() {
//     // הוספת בדיקה בטוחה למניעת שגיאות קומפילציה
//     if (!this.cart || !this.userId || this.cart.items.length === 0) {
//       alert('הסל שלך ריק');
//       return;
//     }

//     if (confirm('האם את בטוחה שברצונך לבצע את הרכישה?')) {
//       // תיקון כאן: שימוש ב-CartId (עם אות גדולה או קטנה בהתאם ל-Model שלך באנגולר)
//       // אם ב-Interface שלך כתוב id, תשני ב-DTO. אם ב-DTO כתוב CartId, תשני כאן.
//       const cartId = (this.cart as any).cartId || (this.cart as any).id;

//       this.purchaseService.createPurchase(cartId, this.userId).subscribe({
//         next: (res) => {
//           alert('הרכישה בוצעה בהצלחה! תודה רבה.');
//           this.cartService.clearCart(); 
//           this.router.navigate(['/gifts']); 
//         },
//         error: (err) => {
//           console.error('Purchase failed', err);
//           alert('חלה שגיאה בביצוע הרכישה.');
//         }
//       });
//     }
//   }

//   ngOnDestroy(): void {
//     this.cartSubscription?.unsubscribe();
//   }

//   loadCart() {
//     if (this.userId) {
//       this.cartService.getCart(this.userId).subscribe();
//     }
//   }

//   updateQuantity(item: CartItem, change: number) {
//     const newQuantity = item.quantity + change;
//     if (newQuantity > 0 && newQuantity <= 100 && this.userId) {
//       this.cartService.updateQuantity(item.cartItemId, newQuantity, this.userId).subscribe();
//     }
//   }

//   removeItem(itemId: number) {
//     if (this.userId && confirm('האם להסיר את הפריט מהסל?')) {
//       this.cartService.removeItem(itemId, this.userId).subscribe();
//     }
//   }
// }
import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';
import { AuthService } from '../../services/auth';
import { PurchaseService } from '../../services/purchase';
import { Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-carts',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './carts.html',
  styleUrls: ['./carts.css']
})
export class CartsComponent implements OnInit, OnDestroy {
  private cartService = inject(CartService);
  private auth = inject(AuthService);
  private purchaseService = inject(PurchaseService);
  private router = inject(Router);

  cart: any = null;
  userId: number | null = null;
  private cartSubscription?: Subscription;

  ngOnInit(): void {
    const user = this.auth.currentUser();
    if (user) {
      // חילוץ ה-ID של המשתמש בצורה בטוחה
      this.userId = user.id || (user as any).userId;
      this.loadCart();
    }

    // האזנה לשינויים בסל
    this.cartSubscription = this.cartService.cart$.subscribe(data => {
      this.cart = data;
      console.log('Cart Data on Page:', data); // לבדיקה ב-Console
    });
  }

  loadCart() {
    if (this.userId) {
      this.cartService.getCart(this.userId).subscribe();
    }
  }

  // פונקציית עזר לחישוב סכום פריט (כמות כפול מחיר)
  getItemTotal(item: any): number {
    return (item.gift?.ticketPrice || 0) * item.quantity;
  }

  // פונקציית עזר לחישוב סה"כ לתשלום
  getCartTotal(): number {
    if (!this.cart || !this.cart.items) return 0;
    return this.cart.items.reduce((acc: number, item: any) => acc + this.getItemTotal(item), 0);
  }

 updateQuantity(item: any, change: number) {
  const newQuantity = item.quantity + change;
  if (newQuantity > 0 && this.userId) {
    // חשוב להשתמש ב-cartItemId כפי שמופיע ב-Response של הסווגר ששלחת
    this.cartService.updateQuantity(item.cartItemId, newQuantity, this.userId).subscribe({
      next: () => {
        // ה-refreshCart בתוך ה-Service כבר יעדכן את התצוגה
      },
      error: (err) => console.error("שגיאה בעדכון:", err)
    });
  }
}

removeItem(itemId: number) {
  if (this.userId && confirm('האם להסיר את הפריט מהסל?')) {
    this.cartService.removeItem(itemId, this.userId).subscribe({
      next: () => {
        // יתעדכן אוטומטית
      },
      error: (err) => console.error("שגיאה במחיקה:", err)
    });
  }
}


  checkout() {
    if (!this.cart || !this.userId || this.cart.items.length === 0) {
      alert('הסל ריק');
      return;
    }

    if (confirm('האם את בטוחה שברצונך לבצע רכישה?')) {
      const cartId = this.cart.cartId; // שימוש ב-id של הסל
      this.purchaseService.createPurchase(cartId, this.userId).subscribe({
        next: () => {
          alert('הרכישה בוצעה בהצלחה!');
          this.cartService.clearCart();
          this.router.navigate(['/gifts']);
        },
        error: (err) => alert('שגיאה בביצוע הרכישה')
      });
    }
  }

  ngOnDestroy(): void {
    this.cartSubscription?.unsubscribe();
  }
}
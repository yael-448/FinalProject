// import { Component, OnInit, OnDestroy, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { CartService } from '../../services/cart';
// import { AuthService } from '../../services/auth';
// import { PurchaseService } from '../../services/purchase';
// import { Router, RouterModule } from '@angular/router';
// import { Subscription } from 'rxjs';
// import { BadgeModule } from 'primeng/badge'; // ייבוא המודול של הבאג'
// import { ButtonModule } from 'primeng/button'; // ייבוא המודול של הכפתורים
// import { TooltipModule } from 'primeng/tooltip'; // עבור pTooltip
// @Component({
//   selector: 'app-carts',
//   standalone: true,
//   imports: [CommonModule, RouterModule, BadgeModule, ButtonModule, TooltipModule],
//   templateUrl: './carts.html',
//   styleUrls: ['./carts.css']
// })
// export class CartsComponent implements OnInit, OnDestroy {
//   private cartService = inject(CartService);
//   private auth = inject(AuthService);
//   private purchaseService = inject(PurchaseService);
//   private router = inject(Router);

//   cart: any = null;
//   userId: number | null = null;
//   private cartSubscription?: Subscription;

//   ngOnInit(): void {
//     const user = this.auth.currentUser();
//     if (user) {
//       // חילוץ ה-ID של המשתמש בצורה בטוחה
//       this.userId = user.id || (user as any).userId;
//       this.loadCart();
//     }

//     // האזנה לשינויים בסל
//     this.cartSubscription = this.cartService.cart$.subscribe(data => {
//       this.cart = data;
//       console.log('Cart Data on Page:', data); // לבדיקה ב-Console
//     });
//   }

//   loadCart() {
//     if (this.userId) {
//       this.cartService.getCart(this.userId).subscribe();
//     }
//   }

//   // פונקציית עזר לחישוב סכום פריט (כמות כפול מחיר)
//   getItemTotal(item: any): number {
//     return (item.gift?.ticketPrice || 0) * item.quantity;
//   }

//   // פונקציית עזר לחישוב סה"כ לתשלום
//   getCartTotal(): number {
//     if (!this.cart || !this.cart.items) return 0;
//     return this.cart.items.reduce((acc: number, item: any) => acc + this.getItemTotal(item), 0);
//   }

//  updateQuantity(item: any, change: number) {
//   const newQuantity = item.quantity + change;
//   if (newQuantity > 0 && this.userId) {
//     // חשוב להשתמש ב-cartItemId כפי שמופיע ב-Response של הסווגר ששלחת
//     this.cartService.updateQuantity(item.cartItemId, newQuantity, this.userId).subscribe({
//       next: () => {
//         // ה-refreshCart בתוך ה-Service כבר יעדכן את התצוגה
//       },
//       error: (err) => console.error("שגיאה בעדכון:", err)
//     });
//   }
// }

// removeItem(itemId: number) {
//   if (this.userId && confirm('האם להסיר את הפריט מהסל?')) {
//     this.cartService.removeItem(itemId, this.userId).subscribe({
//       next: () => {
//         // יתעדכן אוטומטית
//       },
//       error: (err) => console.error("שגיאה במחיקה:", err)
//     });
//   }
// }


//   checkout() {
//     if (!this.cart || !this.userId || this.cart.items.length === 0) {
//       alert('הסל ריק');
//       return;
//     }

//     if (confirm('האם את בטוחה שברצונך לבצע רכישה?')) {
//       const cartId = this.cart.cartId; // שימוש ב-id של הסל
//       this.purchaseService.createPurchase(cartId, this.userId).subscribe({
//         next: () => {
//           alert('הרכישה בוצעה בהצלחה!');
//           this.cartService.clearCart();
//           this.router.navigate(['/gifts']);
//         },
//         error: (err) => alert('שגיאה בביצוע הרכישה')
//       });
//     }
//   }

//   ngOnDestroy(): void {
//     this.cartSubscription?.unsubscribe();
//   }
// }







// import { Component, OnInit, OnDestroy, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { CartService } from '../../services/cart';
// import { AuthService } from '../../services/auth';
// import { PurchaseService } from '../../services/purchase';
// import { Router, RouterModule } from '@angular/router';
// import { Subscription } from 'rxjs';
// import { BadgeModule } from 'primeng/badge';
// import { ButtonModule } from 'primeng/button';
// import { TooltipModule } from 'primeng/tooltip';

// @Component({
//   selector: 'app-carts',
//   standalone: true,
//   imports: [CommonModule, RouterModule, BadgeModule, ButtonModule, TooltipModule],
//   templateUrl: './carts.html',
//   styleUrls: ['./carts.css']
// })
// export class CartsComponent implements OnInit, OnDestroy {
//   private cartService = inject(CartService);
//   private auth = inject(AuthService);
//   private purchaseService = inject(PurchaseService);
//   private router = inject(Router);

//   cart: any = null;
//   userId: number | null = null;
//   private cartSubscription?: Subscription;

//   ngOnInit(): void {
//     const user = this.auth.currentUser();
//     if (user) {
//       this.userId = user.id || (user as any).userId;
//       this.loadCart();
//     }

//     this.cartSubscription = this.cartService.cart$.subscribe(data => {
//       if (data) {
//         this.processCartData(data);
//       } else {
//         this.cart = null;
//       }
//     });
//   }


//   trackByFn(index: number, item: any) {
//     return item.cartItemId; 
//   }
// processCartData(data: any) {
//   if (data && data.items) {
//     data.items.forEach((item: any) => {
//       // 1. נבדוק אם השרת שלח משהו בשם imageUrl או image
//       const serverImage = item.imageUrl || item.image;

//       // 2. בניית הנתיב הנכון
//       if (serverImage && typeof serverImage === 'string' && serverImage !== 'undefined') {
//         // אם זה נתיב מלא מהאינטרנט
//         if (serverImage.startsWith('http')) {
//           item.imageUrl = serverImage;
//         } else {
//           // מנקים נתיבים ישנים כדי למנוע כפילויות (כמו image//image)
//           const cleanName = serverImage.replace(/^(\/|assets\/|image\/)+/, '');
//           item.imageUrl = `/image/${cleanName}`;
//         }
//       } 
//       // 3. אם אין תמונה מהשרת, ננסה לפי ה-ID (חייב שיהיה קובץ תואם בתיקייה!)
//       else if (item.giftId) {
//         item.imageUrl = `/image/${item.giftId}.jpg`;
//       } 
//       // 4. ברירת מחדל אחרונה
//       else {
//         item.imageUrl = '/image/8.jpg';
//       }
//     });
//   }
//   this.cart = data;
// }

// // פונקציית השגיאה - אם הניחוש של ה-ID נכשל (כמו שקרה עכשיו), זה יחזיר ל-8.jpg
// handleImageError(event: any) {
//   if (!event.target.src.endsWith('8.jpg')) {
//     event.target.src = '/image/8.jpg';
//   }
// }

//   loadCart() {
//     if (this.userId) {
//       this.cartService.getCart(this.userId).subscribe();
//     }
//   }

//   updateQuantity(item: any, change: number) {
//     const newQuantity = item.quantity + change;
//     if (newQuantity > 0 && this.userId) {
//       // עדכון אופטימי (שינוי מידי במסך)
//       item.quantity = newQuantity;
//       // חישוב מחיר סופי זמני בשורה
//       item.totalPrice = item.quantity * item.giftPrice;
      
//       this.cartService.updateQuantity(item.cartItemId, newQuantity, this.userId).subscribe();
//     }
//   }

//   removeItem(itemId: number) {
//     if (this.userId && confirm('האם להסיר את הפריט מהסל?')) {
//       this.cartService.removeItem(itemId, this.userId).subscribe();
//     }
//   }

//   checkout() {
//     if (!this.cart || !this.userId || this.cart.items.length === 0) return;
//     this.purchaseService.createPurchase(this.cart.cartId, this.userId).subscribe({
//       next: () => {
//         alert('הרכישה בוצעה בהצלחה!');
//         this.cartService.clearCart();
//         this.router.navigate(['/gifts']);
//       },
//       error: () => alert('אירעה שגיאה בביצוע הרכישה')
//     });
//   }

//   ngOnDestroy(): void {
//     this.cartSubscription?.unsubscribe();
//   }
// }
import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';
import { AuthService } from '../../services/auth';
import { PurchaseService } from '../../services/purchase';
import { GiftsService } from '../../services/gift'; // שימי לב שהשם תואם ל-Service שלך
import { Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-carts',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeModule, ButtonModule, TooltipModule],
  templateUrl: './carts.html',
  styleUrls: ['./carts.css']
})
export class CartsComponent implements OnInit, OnDestroy {
  private cartService = inject(CartService);
  private auth = inject(AuthService);
  private purchaseService = inject(PurchaseService);
  private giftService = inject(GiftsService); 
  private router = inject(Router);

  cart: any = null;
  allGifts: any[] = []; 
  userId: number | null = null;
  private cartSubscription?: Subscription;

  ngOnInit(): void {
    const user = this.auth.currentUser();
    if (user) {
      this.userId = user.id || (user as any).userId;
      
      // 1. קודם כל טוענים את כל המתנות מהקטלוג (שימוש ב-getAll כפי שמוגדר ב-Service שלך)
      this.giftService.getAll().subscribe((gifts: any[]) => {
        this.allGifts = gifts;
        console.log('המתנות נטענו בהצלחה:', this.allGifts);
        
        // 2. רק אחרי שיש לנו את רשימת המתנות, נטען את הסל
        this.loadCart();
      });
    }

    // האזנה לשינויים בסל
    this.cartSubscription = this.cartService.cart$.subscribe(data => {
      if (data) {
        this.processCartData(data);
      } else {
        this.cart = null;
      }
    });
  }

  trackByFn(index: number, item: any) {
    return item.cartItemId; 
  }
processCartData(data: any) {
  if (data && data.items && this.allGifts.length > 0) {
    data.items.forEach((item: any) => {
      // התיקון כאן: אנחנו משווים את g.id (מהקטלוג) ל-item.giftId (מהסל)
      const originalGift = this.allGifts.find(g => g.id === item.giftId);
      
      if (originalGift) {
        // לוקחים את הכתובת המדויקת כפי שהיא רשומה בקטלוג
        let giftImage = originalGift.imageUrl || originalGift.image;

        if (giftImage && giftImage !== 'undefined') {
          // מנקים את הנתיב כדי להציג אותו מהתיקייה הנכונה
          const fileName = giftImage.split('/').pop();
          item.imageUrl = `/image/${fileName}`;
        } else {
          item.imageUrl = '/image/8.jpg';
        }
      } else {
        // אם בכל זאת לא מצאנו את המתנה בקטלוג
        item.imageUrl = '/image/8.jpg';
      }
    });
  }
  this.cart = data;
}

  // פונקציית הגנה - אם הקובץ לא נמצא פיזית בתיקייה
  handleImageError(event: any) {
    const defaultImg = '/image/8.jpg';
    if (event.target.src !== window.location.origin + defaultImg) {
      event.target.src = defaultImg;
    }
  }

  loadCart() {
    if (this.userId) {
      this.cartService.getCart(this.userId).subscribe();
    }
  }

  updateQuantity(item: any, change: number) {
    const newQuantity = item.quantity + change;
    if (newQuantity > 0 && this.userId) {
      item.quantity = newQuantity;
      item.totalPrice = item.quantity * item.giftPrice;
      this.cartService.updateQuantity(item.cartItemId, newQuantity, this.userId).subscribe();
    }
  }

  removeItem(itemId: number) {
    if (this.userId && confirm('האם להסיר את הפריט מהסל?')) {
      this.cartService.removeItem(itemId, this.userId).subscribe();
    }
  }

  checkout() {
    if (!this.cart || !this.userId || this.cart.items.length === 0) return;
    this.purchaseService.createPurchase(this.cart.cartId, this.userId).subscribe({
      next: () => {
        alert('הרכישה בוצעה בהצלחה!');
        this.cartService.clearCart();
        this.router.navigate(['/gifts']);
      }
    });
  }

  ngOnDestroy(): void {
    this.cartSubscription?.unsubscribe();
  }
}
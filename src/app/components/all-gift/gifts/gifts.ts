

// import { Component, inject, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, ActivatedRoute, RouterModule } from '@angular/router';

// // Services
// import { GiftsService } from '../../../services/gift';
// import { AuthService } from '../../../services/auth';
// import { CartService } from '../../../services/cart';
// import { CategoryService } from '../../../services/category';
// import { PurchaseService } from '../../../services/purchase';

// // Models
// import { Gift } from '../../../Models/giftModel';
// import { Category } from '../../../Models/categoryModel';

// @Component({
//   selector: 'app-gifts',
//   standalone: true,
//   imports: [CommonModule, FormsModule, RouterModule],
//   templateUrl: './gifts.html',
//   styleUrl: './gifts.scss'
// })
// export class Gifts implements OnInit {
//   private giftsSrv = inject(GiftsService);
//   private categorySrv = inject(CategoryService);
//   public auth = inject(AuthService);
//   private cartService = inject(CartService);
//   private purchaseService = inject(PurchaseService);
//   public router = inject(Router);
//   public activateRoute = inject(ActivatedRoute);

//   gifts: Gift[] = [];
//   filteredGifts: Gift[] = [];
//   categories: Category[] = [];
//   isLoading: boolean = true;

//   // משתני סינון
//   selectedCategory: number = 0;
//   sortOrder: string = 'none';
//   searchName: string = '';

//   // משתני חיפוש למנהל
//   searchDonor: string = '';
//   minPurchasers: number | null = null;

//   ngOnInit() {
//     this.loadCategories();
//     this.loadAllGifts();
//   }

//   loadCategories() {
//     this.categorySrv.getAll().subscribe({
//       next: (data) => this.categories = data,
//       error: (err) => console.error('Error loading categories', err)
//     });
//   }

//   loadAllGifts() {
//     this.isLoading = true;
    
//     // קודם טוענים את כל הרכישות כדי שנוכל לחשב כמויות
//     this.purchaseService.getAllPurchases().subscribe({
//       next: (allPurchases: any[]) => {
        
//         // עכשיו טוענים את המתנות ומצליבים נתונים
//         this.giftsSrv.getAll().subscribe({
//           next: (data: any[]) => {
//             this.gifts = data.map(gift => {
//               // חישוב ידני: כמה פעמים ה-ID של המתנה מופיע ברכישות
//               const count = allPurchases.reduce((acc, purchase) => {
//                 const itemsCount = purchase.cart?.items
//                   ?.filter((item: any) => item.giftId === gift.id)
//                   .reduce((sum: number, item: any) => sum + (item.quantity || 1), 0) || 0;
//                 return acc + itemsCount;
//               }, 0);

//               return { ...gift, purchasersCount: count };
//             });

//             this.applyFilters();
//             this.isLoading = false;
//           },
//           error: (err) => {
//             console.error('Error loading gifts', err);
//             this.isLoading = false;
//           }
//         });
//       },
//       error: (err) => {
//         console.error('Error loading purchases', err);
//         this.isLoading = false;
//       }
//     });
//   }

//   applyFilters() {
//     let tempGifts = [...this.gifts];

//     // 1. סינון לפי קטגוריה
//     if (this.selectedCategory != 0) {
//       tempGifts = tempGifts.filter(g => g.categoryId == this.selectedCategory);
//     }

//     // 2. חיפוש לפי שם מתנה
//     if (this.searchName) {
//       tempGifts = tempGifts.filter(g => 
//         g.name.toLowerCase().includes(this.searchName.toLowerCase())
//       );
//     }

//     // 3. סינוני מנהל
//     if (this.isManager) {
//       if (this.searchDonor) {
//         tempGifts = tempGifts.filter(g => 
//           g.donor?.name?.toLowerCase().includes(this.searchDonor.toLowerCase())
//         );
//       }
      
//       if (this.minPurchasers !== null && this.minPurchasers !== undefined) {
//         tempGifts = tempGifts.filter(g => {
//           const count = (g as any).purchasersCount || 0;
//           return count >= this.minPurchasers!;
//         });
//       }
//     }

//     // 4. מיון
//     if (this.sortOrder === 'price_asc') {
//       tempGifts.sort((a, b) => a.ticketPrice - b.ticketPrice);
//     } else if (this.sortOrder === 'price_desc') {
//       tempGifts.sort((a, b) => b.ticketPrice - a.ticketPrice);
//     } else if (this.sortOrder === 'name') {
//       tempGifts.sort((a, b) => a.name.localeCompare(b.name));
//     }

//     this.filteredGifts = tempGifts;
//   }

//   addToCart(gift: Gift) {
//     const user = this.auth.currentUser(); 
//     if (!user || !user.id) {
//       const event = new CustomEvent('showLoginPopup');
//       window.dispatchEvent(event);
//       return;
//     }

//     this.cartService.addToCart(gift.id, 1, user.id!).subscribe({
//       next: () => {
//         const event = new CustomEvent('showGiftCartAfterAdd', {
//           detail: { userId: user.id, giftName: gift.name }
//         });
//         window.dispatchEvent(event);
//       },
//       error: (err) => alert('חלה שגיאה בהוספה לסל.')
//     });
//   }

//   delete(giftId: number, giftName: string) {
//     this.purchaseService.getAllPurchases().subscribe({
//       next: (allPurchases: any[]) => {
//         const isAlreadyPurchased = allPurchases.some(purchase => 
//           purchase.cart?.items?.some((item: any) => item.giftId === giftId)
//         );

//         if (isAlreadyPurchased) {
//           alert(`❌ עצור! לא ניתן למחוק את "${giftName}". \nהמתנה כבר נרכשה ומופיעה בהזמנות.`);
//           return;
//         }

//         if (confirm(`האם את בטוחה שברצונך למחוק לצמיתות את "${giftName}"?`)) {
//           this.giftsSrv.delete(giftId).subscribe({
//             next: () => {
//               alert('המתנה נמחקה בהצלחה.');
//               this.loadAllGifts();
//             },
//             error: (err) => alert('שגיאה במחיקה מהשרת.')
//           });
//         }
//       },
//       error: (err) => alert("לא ניתן לאמת רכישות. המחיקה בוטלה.")
//     });
//   }

//   get isManager(): boolean {
//     return this.auth.isManager();
//   }
// }

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';

// Services
import { GiftsService } from '../../../services/gift';
import { AuthService } from '../../../services/auth';
import { CartService } from '../../../services/cart';
import { CategoryService } from '../../../services/category';
import { PurchaseService } from '../../../services/purchase';
import { RaffleService } from '../../../services/raffle'; // שירות ההגרלות החדש

// Models
import { Gift } from '../../../Models/giftModel';
import { Category } from '../../../Models/categoryModel';

@Component({
  selector: 'app-gifts',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './gifts.html',
  styleUrl: './gifts.scss'
})
export class Gifts implements OnInit {
  private giftsSrv = inject(GiftsService);
  private categorySrv = inject(CategoryService);
  public auth = inject(AuthService);
  private cartService = inject(CartService);
  private purchaseService = inject(PurchaseService);
  private raffleSrv = inject(RaffleService); // הזרקה
  public router = inject(Router);
  public activateRoute = inject(ActivatedRoute);

  gifts: Gift[] = [];
  filteredGifts: Gift[] = [];
  categories: Category[] = [];
  isLoading: boolean = true;
  isRaffleStarted: boolean = false; // משתנה חדש לבדיקת מצב המכירה

  // משתני סינון
  selectedCategory: number = 0;
  sortOrder: string = 'none';
  searchName: string = '';
  searchDonor: string = '';
  minPurchasers: number | null = null;

  ngOnInit() {
    this.checkRaffleStatus();
    this.loadCategories();
    this.loadAllGifts();
  }

  // בדיקה האם המכירה נסגרה (האם יש זוכים)
  checkRaffleStatus() {
    this.raffleSrv.getWinnersReport().subscribe({
      next: (winners) => {
        if (winners && winners.length > 0) {
          this.isRaffleStarted = true;
        }
      }
    });
  }

  loadCategories() {
    this.categorySrv.getAll().subscribe({
      next: (data) => this.categories = data,
      error: (err) => console.error('Error loading categories', err)
    });
  }

  loadAllGifts() {
    this.isLoading = true;
    this.purchaseService.getAllPurchases().subscribe({
      next: (allPurchases: any[]) => {
        this.giftsSrv.getAll().subscribe({
          next: (data: any[]) => {
            this.gifts = data.map(gift => {
              const count = allPurchases.reduce((acc, purchase) => {
                const itemsCount = purchase.cart?.items
                  ?.filter((item: any) => item.giftId === gift.id)
                  .reduce((sum: number, item: any) => sum + (item.quantity || 1), 0) || 0;
                return acc + itemsCount;
              }, 0);
              return { ...gift, purchasersCount: count };
            });
            this.applyFilters();
            this.isLoading = false;
          },
          error: (err) => { this.isLoading = false; }
        });
      },
      error: (err) => { this.isLoading = false; }
    });
  }

  applyFilters() {
    let tempGifts = [...this.gifts];
    if (this.selectedCategory != 0) tempGifts = tempGifts.filter(g => g.categoryId == this.selectedCategory);
    if (this.searchName) tempGifts = tempGifts.filter(g => g.name.toLowerCase().includes(this.searchName.toLowerCase()));
    
    if (this.isManager) {
      if (this.searchDonor) tempGifts = tempGifts.filter(g => g.donor?.name?.toLowerCase().includes(this.searchDonor.toLowerCase()));
      if (this.minPurchasers !== null) {
        tempGifts = tempGifts.filter(g => ((g as any).purchasersCount || 0) >= this.minPurchasers!);
      }
    }

    if (this.sortOrder === 'price_asc') tempGifts.sort((a, b) => a.ticketPrice - b.ticketPrice);
    else if (this.sortOrder === 'price_desc') tempGifts.sort((a, b) => b.ticketPrice - a.ticketPrice);
    else if (this.sortOrder === 'name') tempGifts.sort((a, b) => a.name.localeCompare(b.name));

    this.filteredGifts = tempGifts;
  }

  addToCart(gift: Gift) {
    if (this.isRaffleStarted) return; // הגנה נוספת
    const user = this.auth.currentUser(); 
    if (!user) {
      window.dispatchEvent(new CustomEvent('showLoginPopup'));
      return;
    }
    this.cartService.addToCart(gift.id, 1, user.id!).subscribe({
      next: () => window.dispatchEvent(new CustomEvent('showGiftCartAfterAdd', { detail: { userId: user.id, giftName: gift.name } })),
      error: () => alert('חלה שגיאה בהוספה לסל.')
    });
  }

  delete(giftId: number, giftName: string) {
    this.purchaseService.getAllPurchases().subscribe({
      next: (allPurchases: any[]) => {
        const isAlreadyPurchased = allPurchases.some(p => p.cart?.items?.some((i: any) => i.giftId === giftId));
        if (isAlreadyPurchased) {
          alert(`❌ לא ניתן למחוק את "${giftName}" כי היא כבר נרכשה.`);
          return;
        }
        if (confirm(`למחוק את "${giftName}"?`)) {
          this.giftsSrv.delete(giftId).subscribe(() => this.loadAllGifts());
        }
      }
    });
  }

  get isManager(): boolean { return this.auth.isManager(); }
}
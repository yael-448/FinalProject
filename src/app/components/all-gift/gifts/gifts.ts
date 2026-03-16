

// import { Component, inject, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, ActivatedRoute, RouterModule } from '@angular/router';

// import { GiftsService } from '../../../services/gift';
// import { AuthService } from '../../../services/auth';
// import { CartService } from '../../../services/cart';
// import { CategoryService } from '../../../services/category';
// import { PurchaseService } from '../../../services/purchase';
// import { RaffleService } from '../../../services/raffle';

// import { Gift } from '../../../Models/giftModel';
// import { Category } from '../../../Models/categoryModel';

// import { ButtonModule } from 'primeng/button';
// import { CardModule } from 'primeng/card';
// import { InputTextModule } from 'primeng/inputtext';
// import { BadgeModule } from 'primeng/badge';
// import { TagModule } from 'primeng/tag';
// import { ProgressSpinnerModule } from 'primeng/progressspinner';
// import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog'; // ייבוא הדיאלוג
// import { AddGift } from '../add-gift/add-gift';
// import { UpdateGift } from '../update-gift/update-gift';

// @Component({
//   selector: 'app-gifts',
//   standalone: true,
//   imports: [
//     CommonModule, 
//     FormsModule, 
//     RouterModule,
//     ButtonModule,
//     CardModule,
//     InputTextModule,
//     BadgeModule,
//     TagModule,
//     ProgressSpinnerModule
//   ],
//   providers: [DialogService], // הוספת השירות כאן
//   templateUrl: './gifts.html',
//   styleUrl: './gifts.scss'
// })
// export class Gifts implements OnInit {
//   private giftsSrv = inject(GiftsService);
//   private categorySrv = inject(CategoryService);
//   public auth = inject(AuthService); 
//   private cartService = inject(CartService);
//   private purchaseService = inject(PurchaseService);
//   private raffleSrv = inject(RaffleService);
//   private dialogService = inject(DialogService); // הזרקת השירות
//   public router = inject(Router);

//   gifts: Gift[] = [];
//   filteredGifts: Gift[] = [];
//   categories: Category[] = [];
//   isLoading: boolean = true;
//   isRaffleStarted: boolean = false;
//   ref: DynamicDialogRef | undefined | null;

//   selectedCategory: number = 0;
//   sortOrder: string = 'none';
//   searchName: string = '';
//   searchDonor: string = '';
//   minPurchasers: number | null = null;

//   ngOnInit() {
//     this.checkRaffleStatus();
//     this.loadCategories();
//     this.loadAllGifts();
//   }

//   // פונקציה לפתיחת ריבוע הוספה
//   openAddDialog() {
//     this.ref = this.dialogService.open(AddGift, {
//       header: 'הוספת מתנה חדשה',
//       width: '500px',
//       contentStyle: { overflow: 'auto' },
//       baseZIndex: 10000,
//       rtl: true
//     });

//     this.ref?.onClose.subscribe((success: boolean) => {
//       if (success) this.loadAllGifts();
//     });
//   }

//   // פונקציה לפתיחת ריבוע עריכה
//   openEditDialog(giftId: number) {
//     this.ref = this.dialogService.open(UpdateGift, {
//       data: { id: giftId }, // מעביר את ה-ID לקומפוננטת העריכה
//       header: 'עריכת מתנה',
//       width: '500px',
//       rtl: true
//     });

//     this.ref?.onClose.subscribe((success: boolean) => {
//       if (success) this.loadAllGifts();
//     });
//   }

//   fixImageUrls(data: any[]): any[] {
//     return data.map(gift => {
//       if (gift.imageUrl) {
//         let img = String(gift.imageUrl).trim().replace('image/', '');
//         gift.imageUrl = 'image/' + img;
//       } else {
//         gift.imageUrl = 'image/8.jpg';
//       }
//       return gift;
//     });
//   }

//   checkRaffleStatus() {
//     this.raffleSrv.getWinnersReport().subscribe({
//       next: (winners) => {
//         if (winners && winners.length > 0) this.isRaffleStarted = true;
//       }
//     });
//   }

//   loadCategories() {
//     this.categorySrv.getAll().subscribe({
//       next: (data) => this.categories = data
//     });
//   }

//   loadAllGifts() {
//     this.isLoading = true;
//     this.purchaseService.getAllPurchases().subscribe({
//       next: (allPurchases: any[]) => {
//         this.giftsSrv.getAll().subscribe({
//           next: (data: any[]) => {
//             const fixedData = this.fixImageUrls(data);
//             this.gifts = fixedData.map(gift => {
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
//           error: () => this.isLoading = false
//         });
//       },
//       error: () => this.isLoading = false
//     });
//   }

//   applyFilters() {
//     let tempGifts = [...this.gifts];
//     if (this.selectedCategory != 0) tempGifts = tempGifts.filter(g => g.categoryId == this.selectedCategory);
//     if (this.searchName) tempGifts = tempGifts.filter(g => g.name.toLowerCase().includes(this.searchName.toLowerCase()));
    
//     if (this.isManager) {
//       if (this.searchDonor) tempGifts = tempGifts.filter(g => g.donor?.name?.toLowerCase().includes(this.searchDonor.toLowerCase()));
//       if (this.minPurchasers !== null) {
//         tempGifts = tempGifts.filter(g => ((g as any).purchasersCount || 0) >= this.minPurchasers!);
//       }
//     }

//     if (this.sortOrder === 'price_asc') tempGifts.sort((a, b) => a.ticketPrice - b.ticketPrice);
//     else if (this.sortOrder === 'price_desc') tempGifts.sort((a, b) => b.ticketPrice - a.ticketPrice);

//     this.filteredGifts = tempGifts;
//   }

//   addToCart(gift: Gift) {
//     if (this.isRaffleStarted) return;
//     const user = this.auth.currentUser(); 
//     if (!user) {
//       window.dispatchEvent(new CustomEvent('showLoginPopup'));
//       return;
//     }
//     this.cartService.addToCart(gift.id, 1, user.id!).subscribe({
//       next: () => window.dispatchEvent(new CustomEvent('showGiftCartAfterAdd', { detail: { userId: user.id, giftName: gift.name } })),
//       error: () => alert('שגיאה בהוספה לסל.')
//     });
//   }

//   delete(giftId: number, giftName: string) {
//     if (confirm(`למחוק את "${giftName}"?`)) {
//       this.giftsSrv.delete(giftId).subscribe(() => this.loadAllGifts());
//     }
//   }

//   get isManager(): boolean { return this.auth.isManager(); }
// }







// import { Component, inject, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, RouterModule } from '@angular/router';

// import { GiftsService } from '../../../services/gift';
// import { AuthService } from '../../../services/auth';
// import { CartService } from '../../../services/cart';
// import { CategoryService } from '../../../services/category';
// import { PurchaseService } from '../../../services/purchase';
// import { RaffleService } from '../../../services/raffle';

// import { Gift } from '../../../Models/giftModel';
// import { Category } from '../../../Models/categoryModel';

// import { ButtonModule } from 'primeng/button';
// import { CardModule } from 'primeng/card';
// import { InputTextModule } from 'primeng/inputtext';
// import { BadgeModule } from 'primeng/badge';
// import { TagModule } from 'primeng/tag';
// import { ProgressSpinnerModule } from 'primeng/progressspinner';
// import { DialogModule } from 'primeng/dialog'; // הדיאלוג הרגיל

// import { AddGift } from '../add-gift/add-gift';
// import { UpdateGift } from '../update-gift/update-gift';

// @Component({
//   selector: 'app-gifts',
//   standalone: true,
//   imports: [
//     CommonModule, 
//     FormsModule, 
//     RouterModule,
//     ButtonModule,
//     CardModule,
//     InputTextModule,
//     BadgeModule,
//     TagModule,
//     ProgressSpinnerModule,
//     DialogModule, // חייב להיות כאן
//     AddGift,      // חייב להיות כאן
//     UpdateGift    // חייב להיות כאן
//   ],
//   templateUrl: './gifts.html',
//   styleUrl: './gifts.scss'
// })
// export class Gifts implements OnInit {
//   private giftsSrv = inject(GiftsService);
//   private categorySrv = inject(CategoryService);
//   public auth = inject(AuthService); 
//   private cartService = inject(CartService);
//   private purchaseService = inject(PurchaseService);
//   private raffleSrv = inject(RaffleService);
//   public router = inject(Router);

//   gifts: Gift[] = [];
//   filteredGifts: Gift[] = [];
//   categories: Category[] = [];
//   isLoading: boolean = true;
//   isRaffleStarted: boolean = false;

//   // משתנים לשליטה בריבועים (Dialogs)
//   displayAdd: boolean = false;
//   displayEdit: boolean = false;
//   selectedGiftId: number | null = null;

//   // משתני פילטרים
//   selectedCategory: number = 0;
//   sortOrder: string = 'none';
//   searchName: string = '';
//   searchDonor: string = '';
//   minPurchasers: number | null = null;

//   ngOnInit() {
//     this.checkRaffleStatus();
//     this.loadCategories();
//     this.loadAllGifts();
//   }

//   // פונקציות לפתיחת הריבועים
//   showAdd() {
//     this.displayAdd = true;
//   }

//   showEdit(id: number) {
//     this.selectedGiftId = id;
//     this.displayEdit = true;
//   }

//   // פונקציה שנקראת כשהוספה/עריכה מסתיימת בהצלחה
//   onTaskComplete() {
//     this.displayAdd = false;
//     this.displayEdit = false;
//     this.loadAllGifts();
//   }

//   fixImageUrls(data: any[]): any[] {
//     return data.map(gift => {
//       if (gift.imageUrl) {
//         let img = String(gift.imageUrl).trim().replace('image/', '');
//         gift.imageUrl = 'image/' + img;
//       } else {
//         gift.imageUrl = 'image/8.jpg';
//       }
//       return gift;
//     });
//   }

//   checkRaffleStatus() {
//     this.raffleSrv.getWinnersReport().subscribe({
//       next: (winners) => {
//         if (winners && winners.length > 0) this.isRaffleStarted = true;
//       }
//     });
//   }

//   loadCategories() {
//     this.categorySrv.getAll().subscribe({
//       next: (data) => this.categories = data
//     });
//   }

//   loadAllGifts() {
//     this.isLoading = true;
//     this.purchaseService.getAllPurchases().subscribe({
//       next: (allPurchases: any[]) => {
//         this.giftsSrv.getAll().subscribe({
//           next: (data: any[]) => {
//             const fixedData = this.fixImageUrls(data);
//             this.gifts = fixedData.map(gift => {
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
//           error: () => this.isLoading = false
//         });
//       },
//       error: () => this.isLoading = false
//     });
//   }

//   applyFilters() {
//     let tempGifts = [...this.gifts];
//     if (this.selectedCategory != 0) tempGifts = tempGifts.filter(g => g.categoryId == this.selectedCategory);
//     if (this.searchName) tempGifts = tempGifts.filter(g => g.name.toLowerCase().includes(this.searchName.toLowerCase()));
    
//     if (this.isManager) {
//       if (this.searchDonor) tempGifts = tempGifts.filter(g => g.donor?.name?.toLowerCase().includes(this.searchDonor.toLowerCase()));
//       if (this.minPurchasers !== null) {
//         tempGifts = tempGifts.filter(g => ((g as any).purchasersCount || 0) >= this.minPurchasers!);
//       }
//     }

//     if (this.sortOrder === 'price_asc') tempGifts.sort((a, b) => a.ticketPrice - b.ticketPrice);
//     else if (this.sortOrder === 'price_desc') tempGifts.sort((a, b) => b.ticketPrice - a.ticketPrice);

//     this.filteredGifts = tempGifts;
//   }

//   addToCart(gift: Gift) {
//     if (this.isRaffleStarted) return;
//     const user = this.auth.currentUser(); 
//     if (!user) {
//       window.dispatchEvent(new CustomEvent('showLoginPopup'));
//       return;
//     }
//     this.cartService.addToCart(gift.id, 1, user.id!).subscribe({
//       next: () => window.dispatchEvent(new CustomEvent('showGiftCartAfterAdd', { detail: { userId: user.id, giftName: gift.name } })),
//       error: () => alert('שגיאה בהוספה לסל.')
//     });
//   }

//   delete(giftId: number, giftName: string) {
//     if (confirm(`למחוק את "${giftName}"?`)) {
//       this.giftsSrv.delete(giftId).subscribe(() => this.loadAllGifts());
//     }
//   }

//   get isManager(): boolean { return this.auth.isManager(); }
// }

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { GiftsService } from '../../../services/gift';
import { AuthService } from '../../../services/auth';
import { CartService } from '../../../services/cart';
import { CategoryService } from '../../../services/category';
import { PurchaseService } from '../../../services/purchase';
import { RaffleService } from '../../../services/raffle';

import { Gift } from '../../../Models/giftModel';
import { Category } from '../../../Models/categoryModel';

import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { BadgeModule } from 'primeng/badge';
import { TagModule } from 'primeng/tag';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DialogModule } from 'primeng/dialog';

import { AddGift } from '../add-gift/add-gift';
import { UpdateGift } from '../update-gift/update-gift';

@Component({
  selector: 'app-gifts',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    RouterModule,
    ButtonModule,
    CardModule,
    InputTextModule,
    BadgeModule,
    TagModule,
    ProgressSpinnerModule,
    DialogModule, 
    AddGift,      
    UpdateGift    
  ],
  templateUrl: './gifts.html',
  styleUrl: './gifts.scss'
})
export class Gifts implements OnInit {
  private giftsSrv = inject(GiftsService);
  private categorySrv = inject(CategoryService);
  public auth = inject(AuthService); 
  private cartService = inject(CartService);
  private purchaseService = inject(PurchaseService);
  private raffleSrv = inject(RaffleService);
  public router = inject(Router);

  gifts: Gift[] = [];
  filteredGifts: Gift[] = [];
  categories: Category[] = [];
  isLoading: boolean = true;
  isRaffleStarted: boolean = false;

  displayAdd: boolean = false;
  displayEdit: boolean = false;
  selectedGiftId: number | null = null;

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

  showAdd() {
    this.displayAdd = true;
  }

  showEdit(id: number) {
    this.selectedGiftId = id;
    this.displayEdit = true;
  }

  onTaskComplete() {
    this.displayAdd = false;
    this.displayEdit = false;
    this.loadAllGifts();
  }

  fixImageUrls(data: any[]): any[] {
    return data.map(gift => {
      if (gift.imageUrl) {
        let img = String(gift.imageUrl).trim().replace('image/', '');
        gift.imageUrl = 'image/' + img;
      } else {
        gift.imageUrl = 'image/8.jpg';
      }
      return gift;
    });
  }

  checkRaffleStatus() {
    this.raffleSrv.getWinnersReport().subscribe({
      next: (winners) => {
        if (winners && winners.length > 0) this.isRaffleStarted = true;
      }
    });
  }

  loadCategories() {
    this.categorySrv.getAll().subscribe({
      next: (data) => this.categories = data
    });
  }

  loadAllGifts() {
    this.isLoading = true;
    this.purchaseService.getAllPurchases().subscribe({
      next: (allPurchases: any[]) => {
        this.giftsSrv.getAll().subscribe({
          next: (data: any[]) => {
            const fixedData = this.fixImageUrls(data);
            this.gifts = fixedData.map(gift => {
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
          error: () => this.isLoading = false
        });
      },
      error: () => this.isLoading = false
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

    this.filteredGifts = tempGifts;
  }

  addToCart(gift: Gift) {
    if (this.isRaffleStarted) return;
    const user = this.auth.currentUser(); 
    if (!user) {
      window.dispatchEvent(new CustomEvent('showLoginPopup'));
      return;
    }
    this.cartService.addToCart(gift.id, 1, user.id!).subscribe({
      next: () => window.dispatchEvent(new CustomEvent('showGiftCartAfterAdd', { detail: { userId: user.id, giftName: gift.name } })),
      error: () => alert('שגיאה בהוספה לסל.')
    });
  }

  // הפונקציה המעודכנת עם הבדיקה שביקשת
  delete(gift: any) {
    // בדיקה האם יש רוכשים למתנה
    if (gift.purchasersCount > 0) {
      alert('אין אפשרות למחוק כי יש רוכשים למתנה הזאת!');
      return;
    }

    if (confirm(`למחוק את "${gift.name}"?`)) {
      this.giftsSrv.delete(gift.id).subscribe(() => this.loadAllGifts());
    }
  }

  get isManager(): boolean { return this.auth.isManager(); }
}
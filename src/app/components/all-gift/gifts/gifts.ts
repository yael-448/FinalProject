import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';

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
    ProgressSpinnerModule
  ],
  templateUrl: './gifts.html',
  styleUrl: './gifts.scss'
})
export class Gifts implements OnInit {
  private giftsSrv = inject(GiftsService);
  private categorySrv = inject(CategoryService);
  public auth = inject(AuthService); // השארתי auth כדי שיתאים ל-logic שלך
  private cartService = inject(CartService);
  private purchaseService = inject(PurchaseService);
  private raffleSrv = inject(RaffleService);
  public router = inject(Router);
  public activateRoute = inject(ActivatedRoute);

  gifts: Gift[] = [];
  filteredGifts: Gift[] = [];
  categories: Category[] = [];
  isLoading: boolean = true;
  isRaffleStarted: boolean = false;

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

  delete(giftId: number, giftName: string) {
    if (confirm(`למחוק את "${giftName}"?`)) {
      this.giftsSrv.delete(giftId).subscribe(() => this.loadAllGifts());
    }
  }

  get isManager(): boolean { return this.auth.isManager(); }
}
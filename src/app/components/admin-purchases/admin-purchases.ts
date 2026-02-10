// 

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PurchaseService } from '../../services/purchase';

@Component({
  selector: 'app-admin-purchases',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-purchases.html',
  styleUrls: ['./admin-purchases.css']
})
export class AdminPurchasesComponent implements OnInit {
  private purchaseService = inject(PurchaseService);
  purchases: any[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadPurchases();
  }

  loadPurchases() {
    this.isLoading = true;
    this.purchaseService.getAllPurchases().subscribe({
      next: (data: any[]) => {
        this.purchases = data.map(p => {
          let total = 0;
          if (p.cart && p.cart.items) {
            total = p.cart.items.reduce((sum: number, item: any) => {
              // בדיקה אם מחיר המתנה נמצא בתוך האובייקט gift או ישירות ב-item
              const itemPrice = item.gift?.ticketPrice || item.price || 0;
              return sum + (itemPrice * item.quantity);
            }, 0);
          }
          return { ...p, totalAmount: total };
        });
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load purchases', err);
        this.isLoading = false;
      }
    });
  }

  // מיון לפי הרכישה היקרה ביותר (סה"כ שקלים)
  sortByPrice() {
    this.purchases.sort((a, b) => b.totalAmount - a.totalAmount);
  }

  // מיון לפי כמות הפריטים (המתנה הנרכשת ביותר/סל גדול)
  sortByPopularity() {
    this.purchases.sort((a, b) => {
      const countA = a.cart?.items?.reduce((s: number, i: any) => s + i.quantity, 0) || 0;
      const countB = b.cart?.items?.reduce((s: number, i: any) => s + i.quantity, 0) || 0;
      return countB - countA;
    });
  }

  // איפוס רשימה (לפי תאריך חדש לישן)
  resetList() {
    this.loadPurchases();
  }
}
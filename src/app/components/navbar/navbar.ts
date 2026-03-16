import { Component, inject, effect, OnInit, OnDestroy, Injector } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth'; 
import { CartService } from '../../services/cart';
import { PurchaseService } from '../../services/purchase';
import { RaffleService } from '../../services/raffle';
import { ButtonModule } from 'primeng/button';
import { BadgeModule } from 'primeng/badge';
import { AvatarModule } from 'primeng/avatar';
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, BadgeModule, AvatarModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  showCartPopup = false;
  showLoginPopup = false;
  cart: any = null;
  showGiftCartPopup = false;
  giftCart: any = null;
  giftCartLoading = false;
  giftCartError = '';
  giftCartSuccess = '';
  userId: number | null = null;
  isRaffleStarted: boolean = false;

  constructor(
    public authService: AuthService, 
    public router: Router, 
    public cartService: CartService,
    private injector: Injector, 
    private purchaseService: PurchaseService, 
    private raffleService: RaffleService
  ) {
    window.addEventListener('showGiftCartAfterAdd', (event: any) => {
      const userId = event.detail?.userId || 1;
      const giftName = event.detail?.giftName || '';
      this.showGiftCartAfterAdd(userId, giftName);
    });
  }

  ngOnInit(): void {
    this.raffleService.getWinnersReport().subscribe({
      next: (winners) => {
        if (winners && winners.length > 0) {
          this.isRaffleStarted = true;
        }
      }
    });

    effect(() => {
      const user = this.authService.currentUser(); 
      if (user) {
        this.cartService.refreshCart().subscribe();
      } else {
        this.cartService.clearCart();
      }
    }, { injector: this.injector });

    this.cartService.cart$.subscribe(cart => {
      this.cart = cart;
    });
  }

  ngOnDestroy(): void {}

 onCartClick() {
  console.log("ניסיון מעבר לסל. מצב הגרלה:", this.isRaffleStarted); 

  // 1. אם ההגרלה התחילה, אנחנו לא מאפשרים להיכנס לסל
  if (this.isRaffleStarted) {
    alert("המכירה הסתיימה, לא ניתן לגשת לסל.");
    return;
  }

  // 2. בדיקה אם המשתמש מחובר
  const user = this.authService.currentUser();
  if (!user) {
    console.log("משתמש לא מחובר, מעבר לדף התחברות");
    this.router.navigate(['/login']);
    return;
  }

  // 3. ניווט לדף הסל (במקום לשנות משתנה של פופ-אפ)
  console.log("מנווט לדף הסל...");
  this.router.navigate(['/cart']); 
}

  logout() {
    this.authService.logout(); 
    this.router.navigate(['/login']);
  }

  showGiftCartAfterAdd(userId: number, giftName?: string) {
    if (this.isRaffleStarted) return;
    this.giftCartLoading = true;
    this.cartService.getCart(userId).subscribe({
      next: (cart: any) => {
        this.giftCart = cart;
        this.giftCartLoading = false;
        this.showGiftCartPopup = true;
        if (giftName) {
          this.giftCartSuccess = `"${giftName}" נוספה לסל!`;
          setTimeout(() => this.giftCartSuccess = '', 2500);
        }
      }
    });
  }
}
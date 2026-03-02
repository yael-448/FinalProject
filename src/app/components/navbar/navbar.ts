import { Component, inject, effect, OnInit, OnDestroy, Injector } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth'; 
import { CartService } from '../../services/cart';
import { PurchaseService } from '../../services/purchase';
import { RaffleService } from '../../services/raffle';
import { ButtonModule } from 'primeng/button';
import { BadgeModule } from 'primeng/badge';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, BadgeModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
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
    if (this.isRaffleStarted) return;
    const user = this.authService.currentUser();
    if (!user) {
      this.showLoginPopup = true;
      return;
    }
    
    let userId = (user as any).id || (user as any).userId || 1;
    this.cartService.getCart(userId).subscribe({
      next: (cart) => {
        this.cart = cart;
        this.showCartPopup = true;
      },
      error: () => {
        this.cart = null;
        this.showCartPopup = true;
      }
    });
  }

  logout() {
    this.authService.logout(); 
    this.router.navigate(['/login']);
  }

  showGiftCartAfterAdd(userId: number, giftName?: string) {
    if (this.isRaffleStarted) return;
    this.giftCartLoading = true;
    this.cartService.getCart(userId).subscribe({
      next: (cart) => {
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
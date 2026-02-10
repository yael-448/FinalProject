import { Component, inject, effect, OnInit, OnDestroy, Injector } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth'; 
import { CartService } from '../../services/cart';
import { PurchaseService } from '../../services/purchase';
import { RaffleService } from '../../services/raffle';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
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
  cartCountSub: any;
  
  isRaffleStarted: boolean = false; // <--- הוספת המשתנה שחסר ל-HTML

  constructor(
    public authService: AuthService, 
    private router: Router, 
    public cartService: CartService,
    private injector: Injector, 
    private purchaseService: PurchaseService, 
    private raffleService: RaffleService // <--- השירות כבר מוזרק כאן, מעולה
  ) {
    window.addEventListener('showGiftCartAfterAdd', (event: any) => {
      const userId = event.detail?.userId || 1;
      const giftName = event.detail?.giftName || '';
      this.showGiftCartAfterAdd(userId, giftName);
    });
  }

  ngOnInit(): void {
    // בדיקה האם ההגרלה החלה כדי להסתיר את הסל <--- תוספת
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
        console.log('User detected, refreshing cart...');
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
    // אם ההגרלה התחילה, לא נאפשר לפתוח את הסל
    if (this.isRaffleStarted) return; // <--- הגנה ליתר ביטחון

    const user = this.authService.currentUser();
    if (!user) {
      this.showLoginPopup = true;
      return;
    }
    
    let userId = 1;
    if (typeof user === 'object') {
      if ('id' in user && typeof (user as any).id === 'number') userId = (user as any).id;
      else if ('userId' in user && typeof (user as any).userId === 'number') userId = (user as any).userId;
    }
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

  closeCartPopup() {
    this.showCartPopup = false;
  }

  closeLoginPopup() {
    this.showLoginPopup = false;
  }

  goToCartPage() {
    this.closeCartPopup();
    this.router.navigate(['/cart']);
  }

  goToRegister() {
    this.closeLoginPopup();
    this.router.navigate(['/register']);
  }

  showGiftCartAfterAdd(userId: number, giftName?: string) {
    if (this.isRaffleStarted) return; // <--- הגנה

    this.giftCartLoading = true;
    this.giftCartError = '';
    this.cartService.getCart(userId).subscribe({
      next: (cart) => {
        this.giftCart = cart;
        this.giftCartLoading = false;
        this.showGiftCartPopup = true;
        if (giftName) {
          this.giftCartSuccess = `"${giftName}" נוספה לסל בהצלחה!`;
          setTimeout(() => this.giftCartSuccess = '', 2500);
        }
      },
      error: (err) => {
        this.giftCartError = 'שגיאה בטעינת הסל';
        this.giftCartLoading = false;
        this.showGiftCartPopup = true;
      }
    });
  }

  closeGiftCartPopup() {
    this.showGiftCartPopup = false;
  }

  get userName(): string {
    return this.authService.currentUser?.name || 'אורח';
  }

  logout() {
    this.authService.logout(); 
    this.router.navigate(['/login']);
  }
}
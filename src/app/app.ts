import { Component, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
    standalone: true,
  imports: [RouterOutlet,NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('chinese-auction-client');
  @ViewChild(NavbarComponent) navbar?: NavbarComponent;

  // Provide a static accessor for GiftsComponent to call showGiftCartAfterAdd
  static navbarRef: NavbarComponent | null = null;

  ngAfterViewInit() {
    App.navbarRef = this.navbar || null;
    // Force clear cart on user switch (root-level)
    if (this.navbar) {
      // Listen for user change and clear cart if needed
      const authService = (this.navbar as any).authService;
      if (authService && typeof authService.currentUser === 'function') {
        let lastUserId: number | null = null;
        setInterval(() => {
          const user = authService.currentUser();
          let userId: number | null = null;
          if (user && typeof user === 'object') {
            if ('id' in user && typeof (user as any).id === 'number') userId = (user as any).id;
            else if ('userId' in user && typeof (user as any).userId === 'number') userId = (user as any).userId;
          }
          if (userId !== lastUserId) {
            lastUserId = userId;
            const cartService = this.navbar && (this.navbar as any).cartService;
            if (cartService && typeof cartService.clearCart === 'function') {
              cartService.clearCart();
            }
          }
        }, 1000);
      }
    }
  }
}

import { Routes } from '@angular/router';
import { Gifts } from './components/all-gift/gifts/gifts';
import { LoginComponent } from './components/auth/login/login';
import { RegisterComponent } from './components/auth/register/register';
import { AddGift } from './components/all-gift/add-gift/add-gift';
import { UpdateGift } from './components/all-gift/update-gift/update-gift';
import { Component } from '@angular/core';
import { CartsComponent } from './components/carts/carts';
import { AdminPurchasesComponent } from './components/admin-purchases/admin-purchases';
import { AddDonor } from './components/all-donor/add-donor/add-donor';
import { DonorService } from './services/donor';
import { UpdateDonor } from './components/all-donor/update-donor/update-donor';
import { GetDonors } from './components/all-donor/get-donors/get-donors';
import { AdminRaffleComponent } from './components/admin-raffle/admin-raffle';
import { RaffleResults } from './components/raffle-results/raffle-results';

// --- קומפוננטות זריזות ---

@Component({
  standalone: true,
  template: `
    <div class="container py-5 mt-5 text-center" style="direction: rtl;">
      <h1 class="display-4 fw-bold text-primary">מי אנחנו?</h1>
      <hr class="mx-auto" style="width: 60px; height: 5px; background: #6c5ce7;">
      <p class="lead mt-4">ברוכים הבאים למכירה הסינית של בוטסופ!</p>
      <p>אנחנו כאן כדי לאפשר לכם לזכות במתנות הכי שוות שיש, עם שקיפות מלאה וחוויה מרגשת.</p>
    </div>
  `
})
class AboutPage {}

@Component({
  standalone: true,
  template: `
    <div class="container py-5 mt-5 text-center" style="direction: rtl;">
      <h1 class="display-5 fw-bold mb-4">חבילות כרטיסים</h1>
      <div class="row g-4 justify-content-center">
        <div class="col-md-4">
          <div class="card p-4 shadow-sm">
             <h3>חבילת יחיד</h3>
             <p class="h2">50₪</p>
             <p>5 כרטיסי הגרלה</p>
          </div>
        </div>
      </div>
    </div>
  `
})
class PackagesPage {}

// --- מערך הנתיבים המעודכן ---

export const routes: Routes = [
  // שיניתי את זה שייפתח ישר במתנות במקום בלוגין (לבחירתך)
  { path: '', redirectTo: 'gifts', pathMatch: 'full' }, 
  
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  
 
  { path: 'about', component: AboutPage },
  { path: 'packages', component: PackagesPage },

  { 
    path: 'gifts', 
    children: [
      { path: '', component: Gifts },
      { path: 'add', component: AddGift },
      { path: 'edit/:id', component: UpdateGift }
    ]
  },

  { path: 'admin/raffle', component: AdminRaffleComponent },
  { path: 'results', component: RaffleResults },

  { 
  path: 'donors', 
  children: [
    { path: '', component: GetDonors },
    { path: 'add', component: AddDonor },
    { path: 'edit/:id', component: UpdateDonor }
  ]
},

 
  { path: 'cart', component: CartsComponent },
  { path: 'admin/purchases', component: AdminPurchasesComponent },
  // דף ברירת מחדל לכל כתובת לא מוכרת
  { path: '**', redirectTo: 'gifts' } 
];
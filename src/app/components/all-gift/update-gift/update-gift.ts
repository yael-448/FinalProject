// import { Component, inject, OnInit } from '@angular/core';
// import { ActivatedRoute, Router, RouterModule } from '@angular/router';
// import { GiftsService } from '../../../services/gift';
// import { DonorService } from '../../../services/donor';
// import { CategoryService } from '../../../services/category';
// import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-update-gift',
//   standalone: true,
//   imports: [ReactiveFormsModule, CommonModule, RouterModule],
//   templateUrl: './update-gift.html',
// })
// export class UpdateGift implements OnInit {
//   private giftsSrv = inject(GiftsService);
//   private donorSrv = inject(DonorService);
//   private categorySrv = inject(CategoryService);
//   private route = inject(ActivatedRoute);
//   private router = inject(Router);

//   giftId!: number;
//   donors: any[] = [];
//   categories: any[] = [];

//   // כאן בוצע התיקון עם הגדרת הטיפוסים המפורשת
//   giftForm = new FormGroup({
//     id: new FormControl<number | null>(0),
//     name: new FormControl<string | null>('', Validators.required),
//     ticketPrice: new FormControl<number | null>(0, [Validators.required, Validators.min(1)]),
//     categoryId: new FormControl<number | null>(null, Validators.required),
//     donorId: new FormControl<number | null>(null, Validators.required),
//     imageUrl: new FormControl<string | null>(''),
//     description: new FormControl<string | null>('')
//   });

//   ngOnInit() {
//     // 1. קבלת ה-ID מה-URL
//     this.giftId = Number(this.route.snapshot.paramMap.get('id'));

//     // 2. טעינת רשימות לבחירה מהשרת
//     this.donorSrv.getDonors().subscribe({
//       next: (list) => this.donors = list,
//       error: (err) => console.error("טעינת תורמים נכשלה", err)
//     });

//     this.categorySrv.getAll().subscribe({
//       next: (list) => this.categories = list,
//       error: (err) => console.error("טעינת קטגוריות נכשלה", err)
//     });

//     // 3. טעינת נתוני המתנה הנוכחית ומילוי הטופס
//     this.giftsSrv.getById(this.giftId).subscribe({
//       next: (gift) => {
//         if (gift) {
//           // שימוש ב-as any כדי למנוע התנגשויות טיפוסים בזמן הריצה
//           this.giftForm.patchValue(gift as any);
//         }
//       },
//       error: (err) => console.error("טעינת המתנה נכשלה", err)
//     });
//   }

//   getImagePath(): string {
//     const imageUrl = this.giftForm.value.imageUrl;
//     return imageUrl ? 'image/' + imageUrl : 'image/8.jpg';
//   }

//   submitForm() {
//     if (this.giftForm.valid) {
//       // שליחת הערכים לעדכון
//       this.giftsSrv.update(this.giftForm.value as any, this.giftId).subscribe({
//         next: () => {
//           alert("השינויים נשמרו בהצלחה!");
//           this.router.navigate(['/gifts']);
//         },
//         error: (err) => {
//           console.error("עדכון נכשל:", err);
//           alert("שגיאה בשמירת הנתונים.");
//         }
//       });
//     }
//   }

//   cancel() {
//     this.router.navigate(['/gifts']);
//   }
// }

import { Component, inject, OnInit, Input, Output, EventEmitter } from '@angular/core'; // הוספת Input, Output, EventEmitter
import { Router, RouterModule } from '@angular/router';
import { GiftsService } from '../../../services/gift';
import { DonorService } from '../../../services/donor';
import { CategoryService } from '../../../services/category';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-gift',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './update-gift.html',
})
export class UpdateGift implements OnInit {
  private giftsSrv = inject(GiftsService);
  private donorSrv = inject(DonorService);
  private categorySrv = inject(CategoryService);
  private router = inject(Router);

  // ה-Input שמקבל את ה-ID מהקומפוננטה של דף המתנות
  @Input() giftId!: number | null; 

  // אירועים לעדכון הקומפוננטה האם (Gifts)
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  donors: any[] = [];
  categories: any[] = [];

  giftForm = new FormGroup({
    id: new FormControl<number | null>(0),
    name: new FormControl<string | null>('', Validators.required),
    ticketPrice: new FormControl<number | null>(0, [Validators.required, Validators.min(1)]),
    categoryId: new FormControl<number | null>(null, Validators.required),
    donorId: new FormControl<number | null>(null, Validators.required),
    imageUrl: new FormControl<string | null>(''),
    description: new FormControl<string | null>('')
  });

  ngOnInit() {
    // טעינת רשימות לבחירה
    this.donorSrv.getDonors().subscribe(list => this.donors = list);
    this.categorySrv.getAll().subscribe(list => this.categories = list);

    // טעינת נתוני המתנה לפי ה-giftId שהתקבל ב-Input
    if (this.giftId) {
      this.loadGiftData();
    }
  }

  loadGiftData() {
    this.giftsSrv.getById(this.giftId!).subscribe({
      next: (gift) => {
        if (gift) {
          this.giftForm.patchValue(gift as any);
        }
      },
      error: (err) => console.error("טעינת המתנה נכשלה", err)
    });
  }

  submitForm() {
    if (this.giftForm.valid && this.giftId) {
      this.giftsSrv.update(this.giftForm.value as any, this.giftId).subscribe({
        next: () => {
          // במקום ניווט, אנחנו יורים אירוע שהצלחנו
          this.saved.emit();
        },
        error: (err) => {
          console.error("עדכון נכשל:", err);
          alert("שגיאה בשמירת הנתונים.");
        }
      });
    }
  }

  cancel() {
    // יורד אירוע ביטול לסגירת הריבוע
    this.cancelled.emit();
  }
}
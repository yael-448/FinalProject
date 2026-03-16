// // import { Component, inject } from '@angular/core';
// // import { GiftsService } from '../../../services/gift';
// // import { Router } from '@angular/router';
// // import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// // import { CommonModule } from '@angular/common';

// // @Component({
// //   selector: 'app-add-gift',
// //   standalone: true,
// //   imports: [ReactiveFormsModule, CommonModule],
// //   templateUrl: './add-gift.html',
// //   // styleUrl: './add-gift.css' // וודאי שהקובץ קיים
// // })
// // export class AddGift {
// //   giftsSrv = inject(GiftsService);
// //   router = inject(Router);

// //   // משתנה שקובע אם אנחנו במצב עריכה או הוספה (בשביל העיצוב)
// //   isEditMode = false; 

// //   giftForm = new FormGroup({
// //     name: new FormControl('', [Validators.required]),
// //     ticketPrice: new FormControl(10, [Validators.required, Validators.min(1)]),
// //     categoryId: new FormControl(1, [Validators.required]),
// //     donorId: new FormControl(1, [Validators.required]),
// //     imageUrl: new FormControl('')
// //   });

// //   // שיניתי את שם הפונקציה ל-submitForm כדי שתתאים ל-HTML
// //   submitForm() {
// //     if (this.giftForm.valid) {
// //       const giftData = this.giftForm.value;
      
// //       this.giftsSrv.add(giftData as any).subscribe({
// //         next: (res) => {
// //           console.log("הצלחה!", res);
// //           this.router.navigate(['/gifts']);
// //         },
// //         error: (err) => {
// //           console.error("שגיאה:", err.error);
// //           alert("הוספת המתנה נכשלה.");
// //         }
// //       });
// //     }
// //   }

// //   cancel() {
// //     this.router.navigate(['/gifts']);
// //   }
// // }
// import { Component, inject, OnInit } from '@angular/core';
// import { GiftsService } from '../../../services/gift';
// import { Router } from '@angular/router';
// import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { DonorService } from '../../../services/donor';
// import { CategoryService } from '../../../services/category';
// @Component({
//   selector: 'app-add-gift',
//   standalone: true,
//   imports: [ReactiveFormsModule, CommonModule],
//   templateUrl: './add-gift.html',
// })
// export class AddGift implements OnInit {
//   private donorSrv = inject(DonorService);
//   private categorySrv = inject(CategoryService);
//   private giftsSrv = inject(GiftsService);
//   private router = inject(Router);

//   donors: any[] = [];
//   categories: any[] = [];

//   giftForm = new FormGroup({
//     name: new FormControl('', [Validators.required]),
//     ticketPrice: new FormControl(10, [Validators.required, Validators.min(1)]),
//     categoryId: new FormControl(null, [Validators.required]),
//     donorId: new FormControl(null, [Validators.required]),
//     imageUrl: new FormControl(''),
//     description: new FormControl('') // הוספת תיאור אם צריך
//   });

//   ngOnInit() {
//     // טעינת רשימות לבחירה
//     this.donorSrv.getDonors().subscribe(list => this.donors = list);
//     // this.categorySrv.getDonors().subscribe(list => this.categories = list); 
//      this.categorySrv.getAll().subscribe(list => this.categories = list);
//     // הערה: אם לסרביס קטגוריות קוראים אחרת (למשל getAll), תשני כאן.
//   }

//   submitForm() {
//     if (this.giftForm.valid) {
//       this.giftsSrv.add(this.giftForm.value as any).subscribe({
//         next: () => {
//           alert("המתנה נוספה בהצלחה!");
//           this.router.navigate(['/gifts']);
//         },
//         error: (err) => {
//           console.error("שגיאה:", err);
//           alert("הוספת המתנה נכשלה.");
//         }
//       });
//     }
//   }

//   cancel() {
//     this.router.navigate(['/gifts']);
//   }
// }

// import { Component, inject, OnInit } from '@angular/core';
// import { GiftsService } from '../../../services/gift';
// import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { DonorService } from '../../../services/donor';
// import { CategoryService } from '../../../services/category';
// import { DynamicDialogRef } from 'primeng/dynamicdialog';

// @Component({
//   selector: 'app-add-gift',
//   standalone: true,
//   imports: [ReactiveFormsModule, CommonModule],
//   templateUrl: './add-gift.html',
// })
// export class AddGift implements OnInit {
//   private donorSrv = inject(DonorService);
//   private categorySrv = inject(CategoryService);
//   private giftsSrv = inject(GiftsService);
//   private ref = inject(DynamicDialogRef); // הזרקת הרפרנס לסגירה

//   donors: any[] = [];
//   categories: any[] = [];

//   giftForm = new FormGroup({
//     name: new FormControl('', [Validators.required]),
//     ticketPrice: new FormControl(10, [Validators.required, Validators.min(1)]),
//     categoryId: new FormControl(null, [Validators.required]),
//     donorId: new FormControl(null, [Validators.required]),
//     imageUrl: new FormControl(''),
//     description: new FormControl('')
//   });

//   ngOnInit() {
//     this.donorSrv.getDonors().subscribe(list => this.donors = list);
//     this.categorySrv.getAll().subscribe(list => this.categories = list);
//   }

//   submitForm() {
//     if (this.giftForm.valid) {
//       this.giftsSrv.add(this.giftForm.value as any).subscribe({
//         next: () => {
//           this.ref.close(true); // סגירה והחזרת הצלחה
//         },
//         error: (err) => {
//           alert("הוספת המתנה נכשלה.");
//         }
//       });
//     }
//   }

//   cancel() {
//     this.ref.close(false); // סגירה ללא הצלחה
//   }
// }


import { Component, inject, OnInit, Output, EventEmitter } from '@angular/core';
import { GiftsService } from '../../../services/gift';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DonorService } from '../../../services/donor';
import { CategoryService } from '../../../services/category';

@Component({
  selector: 'app-add-gift',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-gift.html',
  styleUrl: './add-gift.css'
})
export class AddGift implements OnInit {
  private donorSrv = inject(DonorService);
  private categorySrv = inject(CategoryService);
  private giftsSrv = inject(GiftsService);

  // הגדרת אירועים כדי לדבר עם הקומפוננטה שפתחה את הדיאלוג
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  donors: any[] = [];
  categories: any[] = [];

  giftForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    ticketPrice: new FormControl(10, [Validators.required, Validators.min(1)]),
    categoryId: new FormControl(null, [Validators.required]),
    donorId: new FormControl(null, [Validators.required]),
    imageUrl: new FormControl(''),
    description: new FormControl('')
  });

  ngOnInit() {
    this.donorSrv.getDonors().subscribe(list => this.donors = list);
    this.categorySrv.getAll().subscribe(list => this.categories = list);
  }

  submitForm() {
    if (this.giftForm.valid) {
      this.giftsSrv.add(this.giftForm.value as any).subscribe({
        next: () => {
          // במקום ref.close, אנחנו יורים אירוע הצלחה
          this.saved.emit();
        },
        error: (err) => {
          console.error("Error adding gift:", err);
          alert("הוספת המתנה נכשלה.");
        }
      });
    }
  }

  cancel() {
    // יורד אירוע ביטול
    this.cancelled.emit();
  }
}
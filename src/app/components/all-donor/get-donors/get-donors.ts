// import { Component, OnInit, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterModule } from '@angular/router';
// import { DonorService } from '../../../services/donor';
// import { donorModel } from '../../../Models/donorModel';

// @Component({
//   selector: 'app-get-donors',
//   standalone: true,
//   imports: [CommonModule, RouterModule],
//   templateUrl: './get-donors.html',
//   styleUrl: './get-donors.css',
// })
// export class GetDonors implements OnInit {
//   private donorSrv = inject(DonorService);
  
//   donors: donorModel[] = [];          // הרשימה המלאה מהשרת
//   filteredDonors: donorModel[] = [];  // הרשימה המסוננת שמוצגת בטבלה

//   ngOnInit() {
//     this.loadDonors();
//   }

//   loadDonors() {
//     this.donorSrv.getDonors().subscribe(data => {
//       this.donors = data;
//       this.filteredDonors = data; // בהתחלה מציגים את כולם
//     });
//   }

//   // פונקציית הסינון שפועלת בכל הקלדה
//   applyFilter(event: Event) {
//     const searchValue = (event.target as HTMLInputElement).value.toLowerCase();
    
//     this.filteredDonors = this.donors.filter(donor => {
//       // חיפוש לפי שם
//       const matchName = donor.name?.toLowerCase().includes(searchValue);
//       // חיפוש לפי אימייל
//       const matchEmail = donor.email?.toLowerCase().includes(searchValue);
//       // חיפוש בתוך רשימת המתנות של התורם
//       const matchGift = donor.gifts?.some(gift => gift.name?.toLowerCase().includes(searchValue));

//       return matchName || matchEmail || matchGift;
//     });
//   }

//   deleteDonor(id: number) {
//     if (confirm('האם אתה בטוח שברצונך למחוק תורם זה?')) {
//       this.donorSrv.deleteDonor(id).subscribe({
//         next: () => {
//           this.donors = this.donors.filter(d => d.id !== id);
//           this.filteredDonors = this.filteredDonors.filter(d => d.id !== id);
//           alert('התורם נמחק בהצלחה');
//         },
//         error: (err) => {
//           console.error("שגיאה במחיקת תורם:", err);
//           alert("מחיקת התורם נכשלה.");
//         }
//       });
//     }
//   }
// }

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; // הוספנו את זה
import { DonorService } from '../../../services/donor';
import { donorModel } from '../../../Models/donorModel';

@Component({
  selector: 'app-get-donors',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule], // חובה להוסיף ReactiveFormsModule
  templateUrl: './get-donors.html',
  styleUrl: './get-donors.css',
})
export class GetDonors implements OnInit {
  private donorSrv = inject(DonorService);
  private fb = inject(FormBuilder);
  
  donors: donorModel[] = [];
  filteredDonors: donorModel[] = [];
  
  // משתני המודאל
  isModalVisible = false;
  isEditMode = false;
  donorForm: FormGroup;
  currentDonorId: number | null = null;

  constructor() {
    // אתחול הטופס
    this.donorForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.loadDonors();
  }

  loadDonors() {
    this.donorSrv.getDonors().subscribe(data => {
      this.donors = data;
      this.filteredDonors = data;
    });
  }

  // פתיחת מודאל - אם נשלח donor זה עריכה, אחרת הוספה
  openModal(donor?: donorModel) {
    this.isModalVisible = true;
    if (donor) {
      this.isEditMode = true;
      this.currentDonorId = donor.id;
      this.donorForm.patchValue(donor); // כאן אנחנו ממלאים את השדות בנתונים הקיימים!
    } else {
      this.isEditMode = false;
      this.currentDonorId = null;
      this.donorForm.reset();
    }
  }

  closeModal() {
    this.isModalVisible = false;
    this.donorForm.reset();
  }


 saveDonor() {
  if (this.donorForm.invalid) return;

  const donorData = this.donorForm.value;

  if (this.isEditMode && this.currentDonorId) {
    // עדכון תורם קיים
    this.donorSrv.updateDonor({ ...donorData, id: this.currentDonorId }).subscribe({
      next: () => {
        this.loadDonors();
        this.closeModal();
        alert('התורם עודכן בהצלחה');
      },
      error: (err) => console.error('שגיאה בעדכון:', err)
    });
  } else {
    // הוספת תורם חדש - הוספת ID: 0 ואיחוד מבנה הנתונים
    const newDonor = {
      name: donorData.name,
      email: donorData.email,
      phone: donorData.phone,
      gifts: []
    };

    this.donorSrv.addDonor(newDonor).subscribe({
      next: () => {
        this.loadDonors();
        this.closeModal();
        alert('התורם נוסף בהצלחה');
      },
      error: (err) => {
        console.error('שגיאה מהשרת:', err);
        alert('ההוספה נכשלה. בדוק אם הנתונים (טלפון/אימייל) תקינים או כבר קיימים.');
      }
    });
  }
}

  applyFilter(event: Event) {
    const searchValue = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredDonors = this.donors.filter(donor => 
      donor.name?.toLowerCase().includes(searchValue) || 
      donor.email?.toLowerCase().includes(searchValue) ||
      donor.gifts?.some(gift => gift.name?.toLowerCase().includes(searchValue))
    );
  }

//   deleteDonor(id: number) {
//     if (confirm('האם למחוק את התורם?')) {
//       this.donorSrv.deleteDonor(id).subscribe(() => {
//         this.donors = this.donors.filter(d => d.id !== id);
//         this.filteredDonors = this.filteredDonors.filter(d => d.id !== id);
//       });
//     }
//   }
// }


deleteDonor(donor: donorModel) { // שיניתי מ-id לאובייקט התורם המלא
  // בדיקה אם יש מתנות
  if (donor.gifts && donor.gifts.length > 0) {
    alert('לא ניתן למחוק תורם זה כיוון שיש לו מתנות רשומות במערכת.');
    return; // עוצר את הפונקציה כאן
  }

  // אם אין מתנות, ממשיכים למחיקה הרגילה
  if (confirm(`האם אתה בטוח שברצונך למחוק את ${donor.name}?`)) {
    this.donorSrv.deleteDonor(donor.id).subscribe({
      next: () => {
        this.donors = this.donors.filter(d => d.id !== donor.id);
        this.filteredDonors = this.filteredDonors.filter(d => d.id !== donor.id);
      },
      error: (err) => console.error('שגיאה במחיקה:', err)
    });
  }
}
}

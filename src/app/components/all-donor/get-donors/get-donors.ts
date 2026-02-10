import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DonorService } from '../../../services/donor';
import { donorModel } from '../../../Models/donorModel';

@Component({
  selector: 'app-get-donors',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './get-donors.html',
  styleUrl: './get-donors.css',
})
export class GetDonors implements OnInit {
  private donorSrv = inject(DonorService);
  
  donors: donorModel[] = [];          // הרשימה המלאה מהשרת
  filteredDonors: donorModel[] = [];  // הרשימה המסוננת שמוצגת בטבלה

  ngOnInit() {
    this.loadDonors();
  }

  loadDonors() {
    this.donorSrv.getDonors().subscribe(data => {
      this.donors = data;
      this.filteredDonors = data; // בהתחלה מציגים את כולם
    });
  }

  // פונקציית הסינון שפועלת בכל הקלדה
  applyFilter(event: Event) {
    const searchValue = (event.target as HTMLInputElement).value.toLowerCase();
    
    this.filteredDonors = this.donors.filter(donor => {
      // חיפוש לפי שם
      const matchName = donor.name?.toLowerCase().includes(searchValue);
      // חיפוש לפי אימייל
      const matchEmail = donor.email?.toLowerCase().includes(searchValue);
      // חיפוש בתוך רשימת המתנות של התורם
      const matchGift = donor.gifts?.some(gift => gift.name?.toLowerCase().includes(searchValue));

      return matchName || matchEmail || matchGift;
    });
  }

  deleteDonor(id: number) {
    if (confirm('האם אתה בטוח שברצונך למחוק תורם זה?')) {
      this.donorSrv.deleteDonor(id).subscribe({
        next: () => {
          this.donors = this.donors.filter(d => d.id !== id);
          this.filteredDonors = this.filteredDonors.filter(d => d.id !== id);
          alert('התורם נמחק בהצלחה');
        },
        error: (err) => {
          console.error("שגיאה במחיקת תורם:", err);
          alert("מחיקת התורם נכשלה.");
        }
      });
    }
  }
}

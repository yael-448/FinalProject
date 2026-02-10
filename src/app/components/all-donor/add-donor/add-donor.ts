import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DonorService } from '../../../services/donor'; // וודאי שהנתיב נכון

@Component({
  selector: 'app-add-donor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './add-donor.html',
  styleUrl: './add-donor.css',
})
export class AddDonor {
  private fb = inject(FormBuilder);
  private donorSrv = inject(DonorService);
  private router = inject(Router);

  donorForm: FormGroup;

  constructor() {
    this.donorForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{9,10}$')]]
    });
  }

  onSubmit() {
    if (this.donorForm.valid) {
      // יצירת אובייקט שתואם ל-CreateDonorDto בשרת (כולל מערך מתנות ריק)
      const newDonor = {
        ...this.donorForm.value,
        gifts: [] 
      };

      this.donorSrv.addDonor(newDonor).subscribe({
        next: () => {
          alert('התורם נוסף בהצלחה!');
          this.router.navigate(['/donors']); // ניתוב חזרה לרשימה
        },
        error: (err) => console.error('Error adding donor:', err)
      });
    }
  }
}
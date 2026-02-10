import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DonorService } from '../../../services/donor';

@Component({
  selector: 'app-update-donor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './update-donor.html',
  styleUrl: './update-donor.css',
})
export class UpdateDonor implements OnInit {
  private fb = inject(FormBuilder);
  private donorSrv = inject(DonorService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  updateForm: FormGroup;
  donorId!: number;

  constructor() {
    this.updateForm = this.fb.group({
      id: [0],
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    // שליפת ה-ID מה-URL
    this.donorId = Number(this.route.snapshot.paramMap.get('id'));
    
    // טעינת נתוני התורם הנוכחיים מהשרת כדי למלא את הטופס
    this.donorSrv.getDonorById(this.donorId).subscribe({
      next: (donor) => {
        this.updateForm.patchValue(donor);
      },
      error: (err) => console.error('Error loading donor:', err)
    });
  }

  onUpdate() {
    if (this.updateForm.valid) {
      this.donorSrv.updateDonor(this.updateForm.value).subscribe({
        next: () => {
          alert('התורם עודכן בהצלחה!');
          this.router.navigate(['/donors']);
        },
        error: (err) => console.error('Error updating donor:', err)
      });
    }
  }
}

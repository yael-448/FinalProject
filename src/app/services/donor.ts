// import { Injectable } from '@angular/core';
// import { inject,  } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import {  DonorDTO } from '../Models/donorDTO';
// import { donorModel } from '../Models/donorModel';
// @Injectable({ providedIn: 'root' })
// export class DonorService {
//   private http = inject(HttpClient);
//   private apiUrl = 'https://localhost:7127/api/Donors';

//   getAll() {
//     return this.http.get<donorModel[]>(this.apiUrl);
//   }

//   add(donor: DonorDTO) {
//     return this.http.post<donorModel>(this.apiUrl, donor);
//   }
// }
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {  DonorDTO } from '../Models/donorDTO';
import { donorModel } from '../Models/donorModel';



@Injectable({
  providedIn: 'root'
})
export class DonorService {
  private apiUrl = 'https://localhost:7127/api/Donor'; 


  constructor(private http: HttpClient) { }

  // קבלת כל התורמים
  getDonors(): Observable<donorModel[]> {
    return this.http.get<donorModel[]>(this.apiUrl);
  }

  // קבלת תורם לפי ID
  getDonorById(id: number): Observable<donorModel> {
    return this.http.get<donorModel>(`${this.apiUrl}/${id}`);
  }

  // הוספת תורם חדש
   addDonor(donor: DonorDTO): Observable<donorModel> {
    return this.http.post<donorModel>(this.apiUrl, donor);
  }

  // עדכון תורם
  updateDonor(donor: donorModel): Observable<donorModel> {
    return this.http.put<donorModel>(`${this.apiUrl}/${donor.id}`, donor);
}

  // מחיקת תורם
 deleteDonor(id: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/${id}`);
  }
}
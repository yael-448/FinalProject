
// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import {  DonorDTO } from '../Models/donorDTO';
// import { donorModel } from '../Models/donorModel';



// @Injectable({
//   providedIn: 'root'
// })
// export class DonorService {
//   private apiUrl = 'https://localhost:7127/api/Donor'; 


//   constructor(private http: HttpClient) { }

//   // קבלת כל התורמים
//   getDonors(): Observable<donorModel[]> {
//     return this.http.get<donorModel[]>(this.apiUrl);
//   }

//   // קבלת תורם לפי ID
//   getDonorById(id: number): Observable<donorModel> {
//     return this.http.get<donorModel>(`${this.apiUrl}/${id}`);
//   }

//   // הוספת תורם חדש
//    addDonor(donor: DonorDTO): Observable<donorModel> {
//     return this.http.post<donorModel>(this.apiUrl, donor);
//   }

//   // עדכון תורם
//   updateDonor(donor: donorModel): Observable<donorModel> {
//     return this.http.put<donorModel>(`${this.apiUrl}/${donor.id}`, donor);
// }

//   // מחיקת תורם
//  deleteDonor(id: number): Observable<boolean> {
//     return this.http.delete<boolean>(`${this.apiUrl}/${id}`);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http'; // הוספנו HttpHeaders
import { Observable } from 'rxjs';
import { DonorDTO } from '../Models/donorDTO';
import { donorModel } from '../Models/donorModel';

@Injectable({
  providedIn: 'root'
})
export class DonorService {
  private apiUrl = 'https://localhost:7127/api/Donor'; 

  constructor(private http: HttpClient) { }

  // פונקציית עזר להוצאת הטוקן והגדרת ה-Headers
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token'); // ודאי שזה השם שבו את שומרת את הטוקן ב-Login
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  // קבלת כל התורמים
  getDonors(): Observable<donorModel[]> {
    return this.http.get<donorModel[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  // קבלת תורם לפי ID
  getDonorById(id: number): Observable<donorModel> {
    return this.http.get<donorModel>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  // הוספת תורם חדש
  addDonor(donor: DonorDTO): Observable<donorModel> {
    return this.http.post<donorModel>(this.apiUrl, donor, { headers: this.getHeaders() });
  }

  // עדכון תורם
  updateDonor(donor: donorModel): Observable<donorModel> {
    return this.http.put<donorModel>(`${this.apiUrl}/${donor.id}`, donor, { headers: this.getHeaders() });
  }

  // מחיקת תורם
 // מחיקת תורם
deleteDonor(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`, { 
    headers: this.getHeaders(),
    responseType: 'text' as 'json' // זה יגרום לאנגולר לקבל את ה-"1" כטקסט בלי להשתגע
  });
}
}
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GiftDTO } from '../Models/giftDTO';
import { Gift } from '../Models/giftModel';

@Injectable({
  providedIn: 'root'
})
export class GiftsService {
  // ודאי שהפורט תואם למה שמוגדר אצלך ב-Visual Studio (בדוגמה זה 7127)
  private apiUrl = 'https://localhost:7127/api/Gifts';
  
  private http = inject(HttpClient);

  // קבלת כל המתנות
  getAll(): Observable<Gift[]> {
    return this.http.get<Gift[]>(this.apiUrl);
  }

  // קבלת מתנה לפי ID (עבור דף פרטים או עריכה)
  getById(id: number): Observable<Gift> {
    return this.http.get<Gift>(`${this.apiUrl}/${id}`);
  }

  // הוספת מתנה חדשה (למנהל בלבד)
  add(gift: GiftDTO): Observable<Gift> {
    return this.http.post<Gift>(this.apiUrl, gift);
  }

  // עדכון מתנה קיימת (למנהל בלבד)
  update(gift: GiftDTO, id: number): Observable<any> {
    // ב-C# בדרך כלל ה-Update מצפה ל-ID ב-URL ולנתונים ב-Body
    return this.http.put(`${this.apiUrl}/${id}`, gift);
  }

  // מחיקת מתנה (למנהל בלבד)
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // פונקציה אופציונלית: קבלת מתנות לפי קטגוריה (אם ה-API שלך תומך בזה)
  getByCategory(categoryId: number): Observable<Gift[]> {
    return this.http.get<Gift[]>(`${this.apiUrl}/category/${categoryId}`);
  }
}
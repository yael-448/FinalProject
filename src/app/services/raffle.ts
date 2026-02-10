import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RaffleDto } from '../Models/RaffleDTO';

@Injectable({
  providedIn: 'root'
})
export class RaffleService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:7127/api/raffles'; 

  // הגרלה למתנה ספציפית - POST /api/raffles/{giftId}
  raffleGift(giftId: number): Observable<RaffleDto> {
    return this.http.post<RaffleDto>(`${this.apiUrl}/${giftId}`, {});
  }

  // דוח זוכים - GET /api/raffles/winners
  getWinnersReport(): Observable<RaffleDto[]> {
    return this.http.get<RaffleDto[]>(`${this.apiUrl}/winners`);
  }

  // דוח הכנסות - GET /api/raffles/income
  getIncomeReport(): Observable<{ totalIncome: number }> {
    return this.http.get<{ totalIncome: number }>(`${this.apiUrl}/income`);
  }
}
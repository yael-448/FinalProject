import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RaffleService } from '../../services/raffle';
import { GiftsService } from '../../services/gift';
import { RaffleDto } from '../../Models/RaffleDTO';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-raffle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-raffle.html',
  styleUrls: ['./admin-raffle.css']
})
export class AdminRaffleComponent implements OnInit {
  private raffleSrv = inject(RaffleService);
  private giftsSrv = inject(GiftsService);

  gifts: any[] = [];
  winners: RaffleDto[] = [];
  totalIncome: number = 0;

  ngOnInit() {
    this.loadInitialData();
  }

  loadInitialData() {
    // טעינת מתנות
    this.giftsSrv.getAll().subscribe(data => this.gifts = data);
    // טעינת דוח זוכים קיים
    this.raffleSrv.getWinnersReport().subscribe(data => this.winners = data);
    // טעינת הכנסות
    this.raffleSrv.getIncomeReport().subscribe(data => this.totalIncome = data.totalIncome);
  }

  runRaffle(giftId: number) {
    this.raffleSrv.raffleGift(giftId).subscribe({
      next: (res) => {
        alert(`יש לנו זוכה! ${res.winnerName} זכה ב-${res.giftName}`);
        this.loadInitialData(); // ריענון הנתונים והדוחות
      },
      error: (err) => alert(err.error?.message || 'שגיאה בביצוע ההגרלה')
    });
  }

  isGiftDrawn(giftId: number): boolean {
    return this.winners.some(w => w.giftId === giftId);
  }
}
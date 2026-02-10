import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RaffleService } from '../../services/raffle';
import { RaffleDto } from '../../Models/RaffleDTO';

@Component({
  selector: 'app-raffle-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './raffle-results.html',
  styleUrls: ['./raffle-results.css']
})
export class RaffleResults implements OnInit {
  private raffleSrv = inject(RaffleService);
  winners: RaffleDto[] = [];
  isLoading = true;

  ngOnInit() {
    this.raffleSrv.getWinnersReport().subscribe({
      next: (data) => {
        this.winners = data;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }
}
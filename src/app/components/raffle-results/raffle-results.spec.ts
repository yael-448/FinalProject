import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RaffleResults } from './raffle-results';

describe('RaffleResults', () => {
  let component: RaffleResults;
  let fixture: ComponentFixture<RaffleResults>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaffleResults]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RaffleResults);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { Raffle } from './raffle';

describe('Raffle', () => {
  let service: Raffle;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Raffle);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

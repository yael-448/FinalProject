import { TestBed } from '@angular/core/testing';
import { CustomerService } from './customer'; // שימי לב ל-C ו-S גדולות

describe('CustomerService', () => {
  let service: CustomerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
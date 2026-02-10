import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminRaffle } from './admin-raffle';

describe('AdminRaffle', () => {
  let component: AdminRaffle;
  let fixture: ComponentFixture<AdminRaffle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminRaffle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminRaffle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

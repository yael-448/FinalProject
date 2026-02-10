import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetDonors } from './get-donors';

describe('GetDonors', () => {
  let component: GetDonors;
  let fixture: ComponentFixture<GetDonors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetDonors]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetDonors);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

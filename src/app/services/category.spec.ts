import { TestBed } from '@angular/core/testing';
import { CategoryService } from './category'; // ייבוא של השירות

describe('CategoryService', () => { // שיניתי את השם לתיאור נכון יותר
  let service: CategoryService; // ✅ התיקון: הסוג הוא CategoryService

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CategoryService] // מומלץ להוסיף את השירות לרשימת הפרוויידרים
    });
    service = TestBed.inject(CategoryService); // עכשיו הסוגים תואמים
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

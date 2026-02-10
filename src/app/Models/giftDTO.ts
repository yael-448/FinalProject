export class GiftDTO {
    id?: number;              // הוספתי ID כי הוא נדרש לעדכון/מחיקה
    name!: string;
    ticketPrice!: number;     // חייב להיות זהה ל-C# (TicketPrice)
    donorId!: number;
    categoryId!: number;      // ב-C# קראת לזה CategoryId
    description?: string;     // ודאי שב-C# יש שדה תואם או שהשרת יתעלם מזה
    imageUrl?: string;
}
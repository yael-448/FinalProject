export interface Gift {
  id: number;
  name: string;
  ticketPrice: number;
  imageUrl?: string;
  description?: string; // הוספתי כדי למנוע את השגיאה ב-Gifts HTML
  categoryId: number;
  donorId: number;
  category?: { id: number; name: string };
  donor?: { id: number; name: string; phone: string; email: string };
   purchasersCount?: number;
}
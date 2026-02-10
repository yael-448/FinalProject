export interface CartItem {
    cartItemId: number;
    giftId: number;
    giftName: string;
    giftPrice: number;
    quantity: number;
    totalPrice: number;
    imageUrl?: string; // Add imageUrl for product image in cart
}
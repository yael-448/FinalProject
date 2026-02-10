import { Gift } from './giftModel';
export interface Category {
    id: number;
    name: string;
    gifts?: Gift[]; // רשימת המתנות השייכות לקטגוריה
}
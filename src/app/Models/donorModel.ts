
import { Gift } from './giftModel';

export interface donorModel {
    id: number;
    name: string;
    email: string;
    phone: string;
    gifts?: Gift[];
}
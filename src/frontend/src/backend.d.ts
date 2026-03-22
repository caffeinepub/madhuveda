import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    name: string;
    description: string;
    badge: string;
    price: string;
}
export interface Inquiry {
    name: string;
    email: string;
    message: string;
}
export interface backendInterface {
    getAllInquiries(): Promise<Array<Inquiry>>;
    getAllNewsletterEmails(): Promise<Array<string>>;
    getInquiryById(id: bigint): Promise<Inquiry>;
    getProductById(id: string): Promise<Product>;
    getProducts(): Promise<Array<Product>>;
    submitInquiry(name: string, email: string, message: string): Promise<void>;
    subscribeNewsletter(email: string): Promise<boolean>;
}

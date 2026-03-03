import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Application {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface Inquiry {
    subject: string;
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    getAllApplications(): Promise<Array<Application>>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    submitApplication(name: string, email: string, phone: string, message: string): Promise<void>;
    submitInquiry(name: string, email: string, phone: string, subject: string, message: string): Promise<void>;
}

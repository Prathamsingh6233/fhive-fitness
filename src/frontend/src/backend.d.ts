import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ChatMessage {
    isUser: boolean;
    message: string;
    timestamp: bigint;
}
export interface DemoRequest {
    name: string;
    email: string;
    company: string;
    message: string;
    timestamp: bigint;
}
export interface backendInterface {
    getChatHistory(sessionId: bigint): Promise<Array<ChatMessage>>;
    getDemoRequests(): Promise<Array<DemoRequest>>;
    sendMessage(sessionId: bigint, message: string): Promise<{
        response: string;
        timestamp: bigint;
    }>;
    submitDemoRequest(name: string, email: string, company: string, message: string): Promise<boolean>;
}

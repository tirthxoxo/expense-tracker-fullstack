// Shared API types (TypeScript) — frontend and server agree on these shapes.
export type TxType = "income" | "expense";
export interface Transaction { id: number; userId: number; type: TxType; amount: number; category: string; note?: string; createdAt: string; }
export interface AuthResponse { token: string; user: { id: number; email: string }; }
export interface Summary { income: number; expense: number; balance: number; byCategory: Record<string, number>; }

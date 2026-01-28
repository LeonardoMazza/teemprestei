export interface Person {
    id: number;
    name: string;
    contact?: string | null;
    created_at?: string;
    updated_at?: string;
    active_loans_count?: number;
}

export type PersonPayload = Pick<Person, 'name' | 'contact'>;


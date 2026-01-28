export interface Card {
    id: number;
    name: string;
    game: string;
    edition?: string | null;
    notes?: string | null;
    created_at?: string;
    updated_at?: string;
    active_loans_count?: number;
}

export type CardPayload = Pick<Card, 'name' | 'game' | 'edition' | 'notes'>;


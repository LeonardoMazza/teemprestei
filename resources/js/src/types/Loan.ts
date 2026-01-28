import type { Card } from './Card';
import type { Person } from './Person';

export interface Loan {
    id: number;
    card_id: number;
    person_id: number;
    loan_date: string;
    expected_return_date?: string | null;
    return_date?: string | null;
    reason?: string | null;
    created_at?: string;
    updated_at?: string;
    status?: 'ACTIVE' | 'OVERDUE' | 'RETURNED';
    card?: Card;
    person?: Person;
}

export type LoanPayload = Pick<
    Loan,
    'card_id' | 'person_id' | 'loan_date' | 'expected_return_date' | 'reason'
>;

export type LoanReturnPayload = Pick<Loan, 'return_date'>;

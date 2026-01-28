import { createContext, useContext } from 'react';
import type { Card, CardPayload } from '../types/Card';
import type { Loan, LoanPayload, LoanReturnPayload } from '../types/Loan';
import type { Person, PersonPayload } from '../types/Person';

export interface AppContextValue {
    cards: Card[];
    people: Person[];
    loans: Loan[];
    loading: boolean;
    error: string | null;
    loadAll: () => Promise<void>;
    addCard: (payload: CardPayload) => Promise<void>;
    updateCard: (id: number, payload: CardPayload) => Promise<void>;
    deleteCard: (id: number) => Promise<void>;
    addPerson: (payload: PersonPayload) => Promise<void>;
    updatePerson: (id: number, payload: PersonPayload) => Promise<void>;
    deletePerson: (id: number) => Promise<void>;
    createLoan: (payload: LoanPayload) => Promise<void>;
    returnLoan: (id: number, payload?: LoanReturnPayload) => Promise<void>;
}

export const AppContext = createContext<AppContextValue | undefined>(undefined);

export const useAppContext = (): AppContextValue => {
    const context = useContext(AppContext);

    if (!context) {
        throw new Error('useAppContext deve ser usado dentro de AppProvider');
    }

    return context;
};


import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { createCard, deleteCard, getCards, updateCard } from "../services/cardService";
import { createLoan, getLoans, returnLoan } from "../services/loanService";
import { createPerson, deletePerson, getPeople, updatePerson } from "../services/personService";
import type { Card, CardPayload } from "../types/Card";
import { AppContext } from "./AppContext";
import type { Loan, LoanPayload, LoanReturnPayload } from "../types/Loan";
import type { Person, PersonPayload } from "../types/Person";
import { useAuth } from "./AuthContext";

interface Props {
    children: ReactNode;
}

export function AppProvider({ children }: Props) {
    const { token } = useAuth();
    const [cards, setCards] = useState<Card[]>([]);
    const [people, setPeople] = useState<Person[]>([]);
    const [loans, setLoans] = useState<Loan[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadAll = useCallback(async (): Promise<void> => {
        if (!token) {
            setCards([]);
            setPeople([]);
            setLoans([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const [cardsData, peopleData, loansData] = await Promise.all([
                getCards(),
                getPeople(),
                getLoans(),
            ]);

            setCards(cardsData);
            setPeople(peopleData);
            setLoans(loansData);
        } catch (err) {
            console.error(err);
            setError('Nao foi possivel carregar os dados.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadAll();
    }, [loadAll, token]);

    const handleAddCard = useCallback(
        async (payload: CardPayload): Promise<void> => {
            const created = await createCard(payload);
            setCards((prev) => [created, ...prev]);
        },
        [],
    );

    const handleUpdateCard = useCallback(
        async (id: number, payload: CardPayload): Promise<void> => {
            const updated = await updateCard(id, payload);
            setCards((prev) => prev.map((card) => (card.id === id ? updated : card)));
        },
        [],
    );

    const handleDeleteCard = useCallback(async (id: number): Promise<void> => {
        await deleteCard(id);
        setCards((prev) => prev.filter((card) => card.id !== id));
        setLoans((prev) => prev.filter((loan) => loan.card_id !== id));
    }, []);

    const handleAddPerson = useCallback(
        async (payload: PersonPayload): Promise<void> => {
            const created = await createPerson(payload);
            setPeople((prev) => [created, ...prev]);
        },
        [],
    );

    const handleUpdatePerson = useCallback(
        async (id: number, payload: PersonPayload): Promise<void> => {
            const updated = await updatePerson(id, payload);
            setPeople((prev) => prev.map((person) => (person.id === id ? updated : person)));
        },
        [],
    );

    const handleDeletePerson = useCallback(async (id: number): Promise<void> => {
        await deletePerson(id);
        setPeople((prev) => prev.filter((person) => person.id !== id));
        setLoans((prev) => prev.filter((loan) => loan.person_id !== id));
    }, []);

    const handleCreateLoan = useCallback(
        async (payload: LoanPayload): Promise<void> => {
            const created = await createLoan(payload);
            setLoans((prev) => [created, ...prev]);
        },
        [],
    );

    const handleReturnLoan = useCallback(
        async (id: number, payload?: LoanReturnPayload): Promise<void> => {
            const updated = await returnLoan(id, payload);
            setLoans((prev) => prev.map((loan) => (loan.id === id ? updated : loan)));
        },
        [],
    );

    const value = useMemo(
        () => ({
            cards,
            people,
            loans,
            loading,
            error,
            loadAll,
            addCard: handleAddCard,
            updateCard: handleUpdateCard,
            deleteCard: handleDeleteCard,
            addPerson: handleAddPerson,
            updatePerson: handleUpdatePerson,
            deletePerson: handleDeletePerson,
            createLoan: handleCreateLoan,
            returnLoan: handleReturnLoan,
        }),
        [
            cards,
            people,
            loans,
            loading,
            error,
            loadAll,
            handleAddCard,
            handleUpdateCard,
            handleDeleteCard,
            handleAddPerson,
            handleUpdatePerson,
            handleDeletePerson,
            handleCreateLoan,
            handleReturnLoan,
        ],
    );

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

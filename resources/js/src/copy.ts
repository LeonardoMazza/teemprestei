export const routes = {
    dashboard: '/',
    cards: '/cartas',
    people: '/tripulacao',
    loans: '/emprestimos',
} as const;

export const navItems = [
    { label: 'Mapa', icon: '🧭', to: routes.dashboard },
    { label: 'Cartas', icon: '🃏', to: routes.cards },
    { label: 'Tripulacao', icon: '☠️', to: routes.people },
    { label: 'Recompensas', icon: '💰', to: routes.loans },
];

export const screenText = {
    dashboard: {
        title: '🧭 Mapa do Tesouro',
        subtitle: 'Cartas atualmente em alto-mar',
        cards: {
            openBounties: '💰 Recompensas em aberto',
            sailingCards: '🃏 Cartas navegando',
        },
    },
    cards: {
        title: '🃏 Cartas do Cofre',
        addButton: '+ Adicionar Carta',
        empty: '📦 Nenhuma carta no cofre ainda',
    },
    people: {
        title: '☠️ Tripulacao',
        subtitle: 'Pessoas que navegam com suas cartas',
        addButton: '+ Novo Tripulante',
        empty: '🏴‍☠️ Nenhum tripulante registrado',
    },
    loans: {
        title: '💰 Recompensas',
        subtitle: 'Cartas emprestadas pelo mundo',
        newLoanTitle: '📜 Novo Acordo',
        markReturned: '✔ Recompensa paga',
        returned: '🏴‍☠️ Missao concluida',
        confirmReturn: '💰 Recompensa paga? Essa carta voltou para o cofre.',
    },
    states: {
        loading: '🌊 Navegando pelos mares...',
        empty: '🌊 Mar calmo por aqui',
        error: '💥 Algo deu errado na viagem',
    },
};


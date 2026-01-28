import api from "../api/axios";
import type { ApiResponse } from "../types/Api";
import type { Card, CardPayload } from "../types/Card";

export async function getCards(): Promise<Card[]> {
    const response = await api.get<ApiResponse<Card[]>>("/cards");
    return response.data.data;
}

export async function createCard(payload: CardPayload): Promise<Card> {
    const response = await api.post<ApiResponse<Card>>("/cards", payload);
    return response.data.data;
}

export async function updateCard(
    id: number,
    payload: CardPayload,
): Promise<Card> {
    const response = await api.put<ApiResponse<Card>>(`/cards/${id}`, payload);
    return response.data.data;
}

export async function deleteCard(id: number): Promise<void> {
    await api.delete(`/cards/${id}`);
}

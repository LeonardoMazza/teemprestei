import api from "../api/axios";
import type { ApiResponse } from "../types/Api";
import type { Person, PersonPayload } from "../types/Person";

export async function getPeople(): Promise<Person[]> {
    const response = await api.get<ApiResponse<Person[]>>("/people");
    return response.data.data;
}

export async function createPerson(payload: PersonPayload): Promise<Person> {
    const response = await api.post<ApiResponse<Person>>("/people", payload);
    return response.data.data;
}

export async function updatePerson(
    id: number,
    payload: PersonPayload,
): Promise<Person> {
    const response = await api.put<ApiResponse<Person>>(`/people/${id}`, payload);
    return response.data.data;
}

export async function deletePerson(id: number): Promise<void> {
    await api.delete(`/people/${id}`);
}

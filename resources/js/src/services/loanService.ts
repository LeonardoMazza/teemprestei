import api from "../api/axios";
import type { ApiResponse } from "../types/Api";
import type { Loan, LoanPayload, LoanReturnPayload } from "../types/Loan";

export async function getLoans(): Promise<Loan[]> {
    const response = await api.get<ApiResponse<Loan[]>>("/loans");
    return response.data.data;
}

export async function createLoan(payload: LoanPayload): Promise<Loan> {
    const response = await api.post<ApiResponse<Loan>>("/loans", payload);
    return response.data.data;
}

export async function returnLoan(
    id: number,
    payload?: LoanReturnPayload,
): Promise<Loan> {
    const response = await api.put<ApiResponse<Loan>>(`/loans/${id}/return`, payload ?? {});
    return response.data.data;
}

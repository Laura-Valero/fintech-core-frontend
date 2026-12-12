import { apiClient } from '../http/ApiClient';
import {
  DepositRequestDTO,
  DepositResponseDataDTO,
  WithdrawalRequestDTO,
  WithdrawalResponseDataDTO,
  TransactionHistoryResponseDTO,
} from '../http/dtos/TransactionDTOs';

//Servicios trabajan con el apiClient: Es una clase utility definida en el HTTP para que la lógica de negocios no dependiera de AXIOS (Pincipios SOLID)

export class TransactionService {
  static async deposit(data: DepositRequestDTO): Promise<DepositResponseDataDTO> {
    return apiClient.post<DepositResponseDataDTO, DepositRequestDTO>('/api/transactions/deposit', data);
  }

  static async withdraw(data: WithdrawalRequestDTO): Promise<WithdrawalResponseDataDTO> {
    return apiClient.post<WithdrawalResponseDataDTO, WithdrawalRequestDTO>('/api/transactions/withdrawal', data);
  }

  static async getHistory(accountId: string): Promise<TransactionHistoryResponseDTO> {
    return apiClient.get<TransactionHistoryResponseDTO>(`/api/transactions/history/${accountId}`);
  }
}

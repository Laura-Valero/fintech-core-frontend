import { TransactionHistory, TransactionRecord } from '../entities/Transaction';

export interface TransferParams {
  sourceAccountId: string;
  destinationAccountId: string;
  amount: number;
  description?: string;
}

export interface DepositParams {
  accountId: string;
  amount: number;
}

export interface DepositResult {
  accountId: string;
  newBalance: number;
  depositedAt: string;
}

export interface WithdrawParams {
  accountId: string;
  amount: number;
}

export interface WithdrawResult {
  accountId: string;
  newBalance: number;
  withdrawnAt: string;
}

export interface TransactionRepository { //Parámetros
  transfer(params: TransferParams): Promise<TransactionRecord>;  //Transferencia
  deposit(params: DepositParams): Promise<DepositResult>; //Depósito
  withdraw(params: WithdrawParams): Promise<WithdrawResult>; //Retiro
  getHistory(accountId: string): Promise<TransactionHistory>; //Historial de transacciones de una cuenta
}

export type TransactionType = 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER';
export type TransactionStatus = 'PENDING' | 'COMPLETED' | 'FAILED';

//Info de la transación
//Representación del dominio que teníamos en el backend

export interface TransactionRecord {
  id: string;
  type: TransactionType;
  amount: number;
  status: TransactionStatus;
  description?: string;
  createdAt: string;
  sourceAccountId?: string;
  destinationAccountId?: string;
}

export interface TransactionHistory { //Una sola clase que tuviera los tipos de transacción como se tienen en la BD
  accountId: string;
  transactions: TransactionRecord[];
}

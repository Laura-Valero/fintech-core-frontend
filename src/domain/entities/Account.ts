export type AccountStatus = 'ACTIVE' | 'FROZEN';

//Cuenta con info de la cuenta

export interface Account {
  id: string;
  accountNumber: string;
  balance: number;
  status: AccountStatus;
  userId: string;
  createdAt?: string;
}

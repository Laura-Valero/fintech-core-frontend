import { Account } from '../entities/Account';

export interface AccountRepository {
  getAccounts(): Promise<Account[]>; //Consultar account, devuelve una cuenta
  createAccount(): Promise<Account>; //Crear una cuenta devuelve la info de la cuenta
  getBalance(accountId: string): Promise<Account>; //Otener el balance le doy el id y me devuelve la cuenta
  freezeAccount(accountId: string): Promise<void>; //Congelar = no devuelve nada 
  unfreezeAccount(accountId: string): Promise<void>; //Descongelar = no devuelve nada
}

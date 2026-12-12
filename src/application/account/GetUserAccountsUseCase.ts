import { AccountRepository } from '../../domain/repositories/AccountRepository';
import { Account } from '../../domain/entities/Account';

//Casos de uso
//Para saber cuales son las cuentas de un usaurio

export class GetUserAccountsUseCase {
  constructor(private readonly accountRepository: AccountRepository) {}

  async execute(): Promise<Account[]> {
    return this.accountRepository.getAccounts();
  }
}

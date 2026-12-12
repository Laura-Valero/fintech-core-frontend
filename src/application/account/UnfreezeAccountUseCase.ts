import { AccountRepository } from '../../domain/repositories/AccountRepository';

//Casos de uso: SOlo se pueden usar los del dominio, no los de capas externas
//Descogelar

//Llamar al repositorio usando inyección de dependencias (Mismo concepto del backend)
export class UnfreezeAccountUseCase {
  constructor(private readonly accountRepository: AccountRepository) {}

  async execute(accountId: string): Promise<void> {
    return this.accountRepository.unfreezeAccount(accountId);
  }
}

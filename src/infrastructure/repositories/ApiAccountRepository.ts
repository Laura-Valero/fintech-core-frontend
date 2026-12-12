import { AccountRepository } from '../../domain/repositories/AccountRepository';
import { Account } from '../../domain/entities/Account';
import { apiClient } from '../http/ApiClient';
import { AccountOutputDTO } from '../http/dtos/AccountDTOs';
import { AccountMapper } from '../mappers/AccountMapper';

//Repositorio de infraestructura: Como va a hacer las operaciones
//Dominio dice que se va a hcaer mientras que inffraestructura el como se va a hacer

export class ApiAccountRepository implements AccountRepository {
  async getAccounts(): Promise<Account[]> {
    const dtos = await apiClient.get<AccountOutputDTO[]>('/api/accounts'); //Vaya a capiClient y haga una petición get a esta ruta
    return dtos.map((dto) => AccountMapper.toDomain(dto));
  }

  async createAccount(): Promise<Account> {
    const dto = await apiClient.post<AccountOutputDTO>('/api/accounts'); //Diga al apiCLient que haga un post a apiAccount y esto devuelve un DTO que con el mapper lo va a convertir a un objeto de doinio (Dato a devolver)
    return AccountMapper.toDomain(dto);
  }

  async getBalance(accountId: string): Promise<Account> {
    const dto = await apiClient.get<AccountOutputDTO>(`/api/accounts/${accountId}/balance`); //Haga un metodo get a esta ruta y reciba el resultado
    return AccountMapper.toDomain(dto); //Resultado se pasa al dato de dominio
  }

  async freezeAccount(accountId: string): Promise<void> {
    await apiClient.patch<unknown>(`/api/accounts/${accountId}/freeze`); //Unknown ya que no se develve nada (También puede ser void), no devuelve valores
  }

  async unfreezeAccount(accountId: string): Promise<void> {
    await apiClient.patch<unknown>(`/api/accounts/${accountId}/unfreeze`);
  }
}

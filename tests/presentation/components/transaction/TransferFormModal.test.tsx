import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { TransferFormModal } from '../../../../src/presentation/components/transaction/TransferFormModal';
import { Account } from '../../../../src/domain/entities/Account';

describe('TransferFormModal', () => {
  // IDs internos (UUID) y números de cuenta amigables de prueba
  const validAccId1 = '123e4567-e89b-12d3-a456-426614174000';
  const validAccId2 = '987fc543-e89b-12d3-a456-426614174999';

  const mockAccounts: Account[] = [
    {
      id: validAccId1,
      userId: 'user-1',
      accountNumber: 'ACC-001',
      balance: 1000,
      status: 'ACTIVE',
      createdAt: '2026-01-01',
    },
    {
      id: validAccId2,
      userId: 'user-1',
      accountNumber: 'ACC-002',
      balance: 500,
      status: 'ACTIVE',
      createdAt: '2026-01-01',
    },
  ];

  // Verifica que el modal no se renderice cuando isOpen es false
  it('retorna null cuando isOpen es false', () => {
    const { container } = render(
      <TransferFormModal
        accounts={mockAccounts}
        isOpen={false}
        isLoading={false}
        error={null}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  // Verifica que muestre error de validación si se envía la cuenta de destino vacía o solo con espacios
  it('muestra error de validación cuando la cuenta de destino está vacía', async () => {
    render(
      <TransferFormModal
        accounts={mockAccounts}
        isOpen={true}
        isLoading={false}
        error={null}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    const destInput = screen.getByLabelText(
      'Cuenta de Destino (Número de cuenta, ej. ACC-...)'
    );
    fireEvent.change(destInput, { target: { value: '   ' } });

    fireEvent.click(
      screen.getByRole('button', { name: 'Confirmar Transferencia' })
    );

    const errorEl = await screen.findByText(
      'El número o ID de cuenta de destino es requerido'
    );
    expect(errorEl).toBeDefined();
  });

  // Verifica que envíe los datos de transferencia usando el número de cuenta de destino (ej. ACC-002)
  it('envía datos de transferencia válidos con número de cuenta', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(
      <TransferFormModal
        accounts={mockAccounts}
        defaultSourceAccountId={validAccId1}
        isOpen={true}
        isLoading={false}
        error={null}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    const destInput = screen.getByLabelText(
      'Cuenta de Destino (Número de cuenta, ej. ACC-...)'
    );
    fireEvent.change(destInput, { target: { value: 'ACC-002' } });

    const amountInput = screen.getByLabelText('Monto a Transferir');
    fireEvent.change(amountInput, { target: { value: '200' } });

    fireEvent.click(
      screen.getByRole('button', { name: 'Confirmar Transferencia' })
    );

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        sourceAccountId: validAccId1,
        destinationAccountId: 'ACC-002',
        amount: 200,
        description: undefined,
      });
    });
  });
});
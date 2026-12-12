import React from 'react';
import { Account } from '../../../domain/entities/Account';

// Tarjeta con el resumen de las cuentas para el dashboard

interface AccountSummaryCardProps {
  accounts: Account[];
}

export const AccountSummaryCard: React.FC<AccountSummaryCardProps> = ({ accounts }) => {
  // Normalizamos a mayúsculas para aceptar "Active" / "ACTIVE" o "Frozen" / "FROZEN"
  const activeAccounts = accounts.filter(
    (a) => String(a.status).toUpperCase() === 'ACTIVE'
  );
  const frozenAccounts = accounts.filter(
    (a) => String(a.status).toUpperCase() === 'FROZEN'
  );

  // Convertimos balance a número por seguridad si llega como string desde la API
  const totalActiveBalance = activeAccounts.reduce(
    (sum, a) => sum + (Number(a.balance) || 0),
    0
  );

  // Formato monetario de presentación visual
  const formattedTotal = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(totalActiveBalance);

  return (
    <div className="account-summary-card">
      <div className="summary-item">
        <span className="summary-label">Saldo Total Activo</span>
        <h3 className="summary-value">{formattedTotal}</h3>
      </div>
      <div className="summary-stats">
        <div className="stat">
          <span className="stat-value">{accounts.length}</span>
          <span className="stat-label">Cuentas Totales</span>
        </div>
        <div className="stat">
          <span className="stat-value text-success">{activeAccounts.length}</span>
          <span className="stat-label">Activas</span>
        </div>
        <div className="stat">
          <span className="stat-value text-danger">{frozenAccounts.length}</span>
          <span className="stat-label">Congeladas</span>
        </div>
      </div>
    </div>
  );
};
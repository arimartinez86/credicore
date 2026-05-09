import Decimal from 'decimal.js';

export function ars(v: string | number | Decimal): string {
  const d = new Decimal(String(v));
  const formatted = d.toFixed(2);
  return formatted.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function pct(v: string | number | Decimal): string {
  const d = new Decimal(String(v)).times(100);
  return d.toFixed(2).replace('.', ',') + ' %';
}

export function formatARS(value: string): string {
  const cleaned = value.replace(/\D/g, '');
  if (!cleaned) return '';
  return cleaned.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function parseARS(value: string): number {
  const cleaned = value.replace(/\D/g, '');
  return cleaned ? parseInt(cleaned, 10) : NaN;
}

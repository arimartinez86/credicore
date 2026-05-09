import Decimal from 'decimal.js';

Decimal.set({
  precision: 28,
  rounding: Decimal.ROUND_HALF_UP,
  toExpNeg: -7,
  toExpPos: 21,
});

export function toDecimal(value: unknown): Decimal {
  if (value instanceof Decimal) return value;
  return new Decimal(String(value));
}

export function formatMonto(value: Decimal | number | string, decimals = 2): string {
  const d = toDecimal(value);
  return d.toFixed(decimals);
}

export function ars(value: string | number): string {
  const d = toDecimal(value);
  const formatted = d.toFixed(2);
  return formatted.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function pct(value: string | number): string {
  const d = toDecimal(value).times(100);
  return d.toFixed(2).replace('.', ',') + ' %';
}

export default Decimal;

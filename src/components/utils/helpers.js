export function currency(n) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(n);
}

export function isNearExpiry(date, days = 30) {
  if (!date) return false;
  const d = new Date(date);
  const diff = (d - new Date()) / (1000 * 60 * 60 * 24);
  return diff <= days;
}

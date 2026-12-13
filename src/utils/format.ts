// Formato español: punto para miles, coma para decimales, fechas DD/MM/AAAA.
// Se escribe a mano porque Intl con 'es-ES' no agrupa los números de cuatro cifras (4200 en vez de 4.200).

export function formatNumber(value: number, decimals = 0): string {
  const negative = value < 0;
  const fixed = Math.abs(value).toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const result = decPart ? `${grouped},${decPart}` : grouped;
  return negative ? `-${result}` : result;
}

export function formatEuro(value: number, decimals = 2): string {
  return `${formatNumber(value, decimals)} €`;
}

export function formatPercent(value: number, decimals = 1, withSign = false): string {
  const sign = withSign && value > 0 ? '+' : '';
  return `${sign}${formatNumber(value, decimals)} %`;
}

export function formatDate(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${date.getFullYear()}`;
}

export function formatThousands(value: number): string {
  return `${formatNumber(value / 1000, 0)} mil`;
}

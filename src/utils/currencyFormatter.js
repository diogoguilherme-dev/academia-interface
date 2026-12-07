export function formatCurrencyInput(value) {
  const onlyDigits = String(value).replace(/\D/g, '');

  if (!onlyDigits) return '';

  const numericValue = Number(onlyDigits) / 100;

  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numericValue);
}

export function parseCurrencyToNumber(formattedValue) {
  if (!formattedValue) return 0;

  const cleanNumber = String(formattedValue)
    .replace(/\./g, '')
    .replace(',', '.');

  return Number(cleanNumber);
}

export function valueFormatter(value) {
  const price = Number(value);
  const formattedValue = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price);

  return formattedValue;
}

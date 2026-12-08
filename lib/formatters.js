export function formatDeliveryDate(date) {
  const [year, month, day] = date.split("-");
  return `${day}.${month}.${year}`;
}

export function formatKilograms(grams) {
  return `${String(grams / 1000).replace(".", ",")} kg`;
}

export function formatPrice(price) {
  return `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} RSD`;
}

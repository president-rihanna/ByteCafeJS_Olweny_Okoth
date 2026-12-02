// =====================================================================
// logic.js – PART 2: pure functions for The Byte Café
// "Pure" means: the result depends only on the arguments, and the
// function changes nothing outside itself (no DOM, no global variables).
// Open exercises/tests.html (with Live Server) to test your functions.
// Replace each "TODO" line with your code. Do not rename the functions.
// =====================================================================

// 2a
export function formatPrice(amount) {
  return `KSh ${amount.toLocaleString('en-KE')}`;
}

// 2b
export function greeting(hour) {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

// 2c
export function isOpen(day, hour) {
  return day >= 1 && day <= 6 && hour >= 7 && hour < 21;
}

// 2d
export function filterByCategory(items, category) {
  if (category === "all") return items;
  return items.filter((item) => item.category === category);
}

// 2e
export function searchItems(items, text) {
  const query = text.trim().toLowerCase();
  return items.filter((item) =>
    item.name.toLowerCase().includes(query) ||
    item.description.toLowerCase().includes(query));
}

// 2f
export function orderTotal(order) {
  return order.reduce((sum, line) => sum + line.price * line.qty, 0);
}

// 2g
export function countItems(order) {
  return order.reduce((sum, line) => sum + line.qty, 0);
}

// 2h
export function addToOrder(order, item) {
  const existing = order.find((line) => line.id === item.id);
  if (existing) {
    return order.map((line) =>
      (line.id === item.id ? { ...line, qty: line.qty + 1 } : line));
  }
  return [...order, { id: item.id, name: item.name, price: item.price, qty: 1 }];
}

// 2i
export function removeFromOrder(order, id) {
  return order.filter((line) => line.id !== id);
}

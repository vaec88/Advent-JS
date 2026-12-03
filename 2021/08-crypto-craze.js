function maxProfit(prices) {
  const maxLength = prices.length - 1;
  let profits = [];
  for (let i = 0; i < maxLength; i++) {
    for (let j = i + 1; j <= maxLength; j++) {
      profits.push(prices[j] - prices[i]);
    }
  }
  const profit = Math.max(...profits);
  return profit > 0 ? profit : -1;
}

const prices = [
  [39, 18, 29, 25, 34, 32, 5], // -> 16 (compra a 18, vende a 34)
  [10, 20, 30, 40, 50, 60, 70], // -> 60 (compra a 10, vende a 70)
  [18, 15, 12, 11, 9, 7], // -> -1 (no hay ganancia posible)
  [3, 3, 3, 3, 3] // -> -1 (no hay ganancia posible)
];

prices.forEach(price => console.log(maxProfit(price)));

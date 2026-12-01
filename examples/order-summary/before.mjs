export function summarize(rows) {
  if (!Array.isArray(rows)) throw new TypeError('rows must be an array');
  const byKey = new Map();
  for (const row of rows) {
    if (!row || typeof row.key !== 'string') {
      continue;
    }
    const key = row.key.trim();
    if (key.length === 0) {
      continue;
    }
    const amount = row.amount;
    if (!Number.isInteger(amount)) {
      continue;
    }
    if (byKey.has(key)) {
      const existing = byKey.get(key);
      existing.amount = existing.amount + amount;
      existing.count = existing.count + 1;
    } else {
      byKey.set(key, { key: key, amount: amount, count: 1 });
    }
  }
  const output = [];
  for (const value of byKey.values()) {
    output.push(value);
  }
  return output;
}

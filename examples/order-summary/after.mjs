export function summarize(rows) {
  if (!Array.isArray(rows)) throw new TypeError('rows must be an array');
  const byKey = new Map();
  for (const row of rows) {
    const entry = readEntry(row);
    if (entry) accumulate(byKey, entry);
  }
  return [...byKey.values()];
}

function readEntry(row) {
  if (!row || typeof row.key !== 'string') return null;
  const key = row.key.trim();
  if (!key) return null;
  const amount = row.amount;
  if (!Number.isInteger(amount)) return null;
  return { key, amount };
}

function accumulate(byKey, { key, amount }) {
  const previous = byKey.get(key) ?? { amount: 0, count: 0 };
  byKey.set(key, { key, amount: previous.count ? previous.amount + amount : amount, count: previous.count + 1 });
}

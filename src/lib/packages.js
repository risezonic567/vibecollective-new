function valuesFor(params, key) {
  if (params && typeof params.getAll === "function") return params.getAll(key).flatMap(value => value.split(",")).filter(Boolean);
  const value = params?.[key];
  return (Array.isArray(value) ? value : value == null ? [] : [value]).flatMap(item => String(item).split(",")).filter(Boolean);
}

function normalize(value) {
  return String(value ?? "").trim().toLowerCase().replace(/\s+/g, "-");
}

function inDuration(nights, range) {
  if (range === "2-3") return nights >= 2 && nights <= 3;
  if (range === "4-5") return nights >= 4 && nights <= 5;
  if (range === "6-7") return nights >= 6 && nights <= 7;
  if (range === "8+") return nights >= 8;
  return false;
}

function inBudget(price, range) {
  if (range === "under-15000") return price < 15000;
  if (range === "15000-30000") return price >= 15000 && price <= 30000;
  if (range === "30000-50000") return price > 30000 && price <= 50000;
  if (range === "above-50000") return price > 50000;
  if (range === "above-30000") return price >= 30000;
  return false;
}

function normalizeBudget(value) {
  const normalized = String(value).toLowerCase().replace(/[₹,\s]/g, "").replaceAll("–", "-");
  const aliases = {
    "under-15000": "under-15000",
    "under15000": "under-15000",
    "15000-30000": "15000-30000",
    "30000-50000": "30000-50000",
    "above-50000": "above-50000",
    "30000+": "above-30000",
  };
  return aliases[normalized] ?? null;
}

export function filterPackages(items, params = {}) {
  const query = normalize(valuesFor(params, "q")[0]).replaceAll("-", " ");
  const destinations = valuesFor(params, "destination").map(normalize);
  const durations = valuesFor(params, "duration");
  const budgets = valuesFor(params, "budget").map(normalizeBudget).filter(Boolean);
  const themes = valuesFor(params, "theme").map(normalize);
  const months = valuesFor(params, "month").map(value => value.toLowerCase());

  return items.filter(item => {
    const searchable = [item.title, item.destinationName, ...(item.themes ?? [])].map(value => normalize(value).replaceAll("-", " ")).join(" ");
    if (query && !searchable.includes(query)) return false;
    if (destinations.length && !destinations.some(destination => destination === normalize(item.destinationSlug) || destination === normalize(item.destinationName))) return false;
    if (durations.length && !durations.some(range => inDuration(Number(item.nights), range))) return false;
    if (budgets.length && !budgets.some(range => inBudget(Number(item.price), range))) return false;
    if (themes.length && !themes.some(theme => item.themes?.map(normalize).includes(theme))) return false;
    if (months.length && !months.some(month => item.months?.some(itemMonth => itemMonth.toLowerCase() === month))) return false;
    return true;
  });
}

export function sortPackages(items, sort = "popularity") {
  const indexed = items.map((item, index) => ({ item, index }));
  indexed.sort((a, b) => {
    if (sort === "price-asc") return a.item.price - b.item.price || a.index - b.index;
    if (sort === "price-desc") return b.item.price - a.item.price || a.index - b.index;
    if (sort === "duration") return a.item.nights - b.item.nights || a.index - b.index;
    if (sort === "popularity") return (b.item.popularity ?? 0) - (a.item.popularity ?? 0) || a.index - b.index;
    return a.index - b.index;
  });
  return indexed.map(entry => entry.item);
}

const isNonNegative = (value: unknown) => Number.isFinite(Number(value)) && Number(value) >= 0;
const amount = (value: unknown) => Math.max(0, Number(value) || 0);

export function calculateSaltBrine(veg: unknown, water: unknown, saltPct: unknown) {
  const vegAmount = amount(veg);
  const waterAmount = amount(water);
  const total = vegAmount + waterAmount;
  const drySalting = waterAmount === 0;
  const saltBasis = drySalting ? vegAmount : waterAmount;
  const saltGrams = Math.round((saltBasis * amount(saltPct)) / 100);
  const valid =
    [veg, water, saltPct].every(isNonNegative) &&
    Number(saltPct) >= 1 &&
    Number(saltPct) <= 8 &&
    total > 0;

  return {
    total,
    drySalting,
    saltBasis,
    saltGrams,
    saltTeaspoons: (saltGrams / 6).toFixed(1),
    valid,
  };
}

export function calculateVinegarBrine(
  vinegar: unknown,
  water: unknown,
  salt: unknown,
  sugar: unknown,
  acidity: unknown,
) {
  const vinegarAmount = amount(vinegar);
  const waterAmount = amount(water);
  const saltAmount = amount(salt);
  const sugarAmount = amount(sugar);
  const acidityAmount = amount(acidity);
  const total = vinegarAmount + waterAmount;
  const vinegarShare = total > 0 ? Math.round((vinegarAmount / total) * 100) : 0;
  const valid =
    [vinegar, water, salt, sugar, acidity].every(isNonNegative) &&
    Number(acidity) >= 0.5 &&
    Number(acidity) <= 10 &&
    total > 0;

  return {
    total,
    vinegarShare,
    saltPct: total > 0 ? ((saltAmount / total) * 100).toFixed(1) : '0.0',
    sugarPct: total > 0 ? ((sugarAmount / total) * 100).toFixed(1) : '0.0',
    brineAcidity: total > 0 ? (vinegarAmount / total) * acidityAmount : 0,
    acidityAmount,
    waterExceeds: waterAmount > vinegarAmount,
    valid,
  };
}

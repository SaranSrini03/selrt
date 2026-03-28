interface CommissionPricingInput {
  characters: number;
  detailedBackground: boolean;
  styleMultiplier: number;
}

export function calcCommissionPrice({
  characters,
  detailedBackground,
  styleMultiplier,
}: CommissionPricingInput): number {
  const base = 1800;
  const characterCost = Math.max(characters - 1, 0) * 900;
  const backgroundCost = detailedBackground ? 700 : 0;
  return Math.round((base + characterCost + backgroundCost) * styleMultiplier);
}

// charge = 50 + 20 x weight, x 1.5 for express, rounded to nearest rupee
export function calculateCharge(weightKg, serviceType) {
  const base = 50 + 20 * Number(weightKg);
  return Math.round(serviceType === 'express' ? base * 1.5 : base);
}

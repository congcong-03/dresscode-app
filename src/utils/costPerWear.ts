export function calcCostPerWear(price: number | null | undefined, wearCount: number): number | null {
  if (price == null || price <= 0) return null;
  if (wearCount <= 0) return price;
  return Math.round((price / wearCount) * 100) / 100;
}

export function formatCostPerWear(price: number | null | undefined, wearCount: number, currency = '¥'): string {
  const cpw = calcCostPerWear(price, wearCount);
  if (cpw == null) return '—';
  return `${currency}${cpw.toFixed(2)}`;
}

export function getCPWLabel(cpw: number | null): string {
  if (cpw == null) return '无价格';
  if (cpw < 5) return '超值';
  if (cpw < 20) return '划算';
  if (cpw < 50) return '一般';
  if (cpw < 100) return '较贵';
  return '昂贵';
}

export function getCPWColor(cpw: number | null, accent: string, defaultColor: string): string {
  if (cpw == null) return defaultColor;
  if (cpw < 5) return '#34C759';
  if (cpw < 20) return accent;
  if (cpw < 50) return '#FF9500';
  return '#FF3B30';
}

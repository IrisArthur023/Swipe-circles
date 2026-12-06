export function formatCedis(amount) {
  return `GH₵ ${Number(amount).toLocaleString('en-GH')}`;
}

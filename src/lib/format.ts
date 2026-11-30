export function formatPrice(price: number) {
  if (typeof price !== 'number' || Number.isNaN(price)) {
    return '-';
  }
  if (price === 0) return 'Miễn phí';
  return `${price.toLocaleString('vi-VN')}₫`;
}

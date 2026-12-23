export const $ = (s, r = document) => r.querySelector(s);
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const money = (n) => '₹' + Number(n || 0).toFixed(2);
export const likeSafe = (s) => String(s).replace(/[%_\\]/g, '\\$&').replace(/[,()]/g, ' ').trim();
export function friendly(err) {
  const m = (err && (err.message || err.details || '')) || 'Something went wrong';
  const map = [
    ['out_of_stock', 'Some items are out of stock now. Please update your cart.'],
    ['product_unavailable', 'An item in your cart is no longer available.'],
    ['below_min_order', 'Your order is below the minimum order amount.'],
    ['pincode_not_serviceable', 'Sorry, we do not deliver to this pincode.'],
    ['store_closed', 'The store is closed right now.'],
    ['upi_not_configured', 'UPI payment is not set up yet. Please choose Cash on Delivery.'],
    ['address_not_found', 'Address not found. Please choose another address.'],
    ['cart_empty', 'Your cart is empty.'],
    ['not_authenticated', 'Please log in first.'],
  ];
  for (const [k, v] of map) if (m.includes(k)) return v;
  return m;
}

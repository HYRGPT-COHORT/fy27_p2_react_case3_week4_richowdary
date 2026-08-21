const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});
 
export function formatCurrency(value) {
  return inrFormatter.format(Number(value || 0));
}
 
export function asList(payload, keys = []) {
  if (Array.isArray(payload)) {
    return payload;
  }
 
  for (const key of keys) {
    if (Array.isArray(payload?.[key])) {
      return payload[key];
    }
  }
 
  return [];
}
 
export function getCategoryName(product) {
  return product?.category?.categoryName || product?.categoryName || 'Uncategorized';
}
 
export function getCartItems(summary) {
  return asList(summary, ['cartItems', 'items', 'products']);
}
 
export function groupCartItems(items) { //groups based on pid
  const groups = new Map();
 
  for (const item of items) {
    const productId = item.productId;
    const quantity = Number(item.productQuantity ?? item.quantity ?? 1);
    const existing = groups.get(productId);
 
    if (existing) {
      existing.productQuantity += quantity;
      existing.cartIds.push(item.cartId);
    } else {
      groups.set(productId, {
        ...item,
        productQuantity: quantity,
        cartIds: [item.cartId],
      });
    }
  }
 
  return Array.from(groups.values());
}
 
export function getCartCount(summary) {//total no.of products
  const items = getCartItems(summary);
  if (items.length) {
    return items.reduce(
      (total, item) => total + Number(item.cartQuantity ?? item.quantity ?? 1),
      0
    );
  }
  return Number(summary?.totalItems ?? summary?.cartQuantity ?? 0);
}
 
export function getCartTotal(summary) {// total cart sum
  if (Array.isArray(summary)) {
    return summary.reduce(
      (total, item) =>
        total +
        Number(
          item.totalPrice ??
            Number(item.productPrice ?? item.price ?? 0) *
              Number(item.quantity ?? item.cartQuantity ?? item.productQuantity ?? 1)
        ),
      0
    );
  }
  if (summary?.totalAmount != null || summary?.cartTotal != null) {
    return Number(summary.totalAmount ?? summary.cartTotal);
  }
  return getCartItems(summary).reduce( //each prod total
    (total, item) =>
      total +
      Number(item.productPrice ?? item.price ?? 0) *
      Number(item.cartQuantity ?? item.quantity ?? item.productQuantity ?? 1),
    0
  );
}
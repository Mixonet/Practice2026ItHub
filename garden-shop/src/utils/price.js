export const getFinalPrice = (product) => product.discont_price || product.price

export const getDiscountPercent = (product) => {
  if (!product.discont_price) return 0
  return Math.round(((product.price - product.discont_price) / product.price) * 100)
}
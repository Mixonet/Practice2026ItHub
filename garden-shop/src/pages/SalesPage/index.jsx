import { useSelector } from 'react-redux'
import ProductsCatalog from '../../components/ProductsCatalog'

function SalesPage() {
  const products = useSelector((state) => state.products.list)
  const saleProducts = products.filter((product) => product.discont_price)

  return (
    <ProductsCatalog title="Discounted items" products={saleProducts} showDiscountFilter={false} />
  )
}

export default SalesPage
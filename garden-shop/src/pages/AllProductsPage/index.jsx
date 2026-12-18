import { useSelector } from 'react-redux'
import ProductsCatalog from '../../components/ProductsCatalog'

function AllProductsPage() {
  const products = useSelector((state) => state.products.list)

  return <ProductsCatalog title="All products" products={products} />
}

export default AllProductsPage
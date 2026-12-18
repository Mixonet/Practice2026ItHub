import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import ProductsCatalog from '../../components/ProductsCatalog'
import NotFoundPage from '../NotFoundPage'

function CategoryProductsPage() {
  const { id } = useParams()
  const categories = useSelector((state) => state.categories.list)
  const status = useSelector((state) => state.categories.status)
  const products = useSelector((state) => state.products.list)

  const category = categories.find((item) => item.id === Number(id))

  if (status === 'ready' && !category) return <NotFoundPage />
  if (!category) return null

  const categoryProducts = products.filter((product) => product.categoryId === category.id)

  return <ProductsCatalog title={category.title} products={categoryProducts} />
}

export default CategoryProductsPage
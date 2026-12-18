import { useState } from 'react'
import { getFinalPrice } from '../../utils/price'
import SectionTitle from '../SectionTitle'
import ProductsFilter from '../ProductsFilter'
import ProductsList from '../ProductsList'
import styles from './styles.module.css'

const initialFilters = { from: '', to: '', discounted: false, sort: 'default' }

function ProductsCatalog({ title, products, showDiscountFilter = true }) {
  const [filters, setFilters] = useState(initialFilters)

  const visibleProducts = products
    .filter((product) => {
      const price = getFinalPrice(product)
      if (filters.from !== '' && price < Number(filters.from)) return false
      if (filters.to !== '' && price > Number(filters.to)) return false
      if (filters.discounted && !product.discont_price) return false
      return true
    })
    .sort((a, b) => {
      if (filters.sort === 'newest') return b.id - a.id
      if (filters.sort === 'priceDesc') return getFinalPrice(b) - getFinalPrice(a)
      if (filters.sort === 'priceAsc') return getFinalPrice(a) - getFinalPrice(b)
      return 0
    })

  return (
    <section className={`container ${styles.catalog}`}>
      <SectionTitle title={title} />
      <ProductsFilter
        filters={filters}
        onChange={setFilters}
        showDiscountFilter={showDiscountFilter}
      />
      <ProductsList products={visibleProducts} />
    </section>
  )
}

export default ProductsCatalog
import ProductCard from '../ProductCard'
import styles from './styles.module.css'

function ProductsList({ products }) {
  if (products.length === 0) {
    return <p className={styles.empty}>No products found</p>
  }

  return (
    <div className={styles.list}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductsList
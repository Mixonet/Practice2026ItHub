import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import { BASE_URL } from '../../utils/constants'
import { getFinalPrice, getDiscountPercent } from '../../utils/price'
import Counter from '../../components/Counter'
import Button from '../../components/Button'
import NotFoundPage from '../NotFoundPage'
import styles from './styles.module.css'

function ProductPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const products = useSelector((state) => state.products.list)
  const status = useSelector((state) => state.products.status)
  const [count, setCount] = useState(1)

  const product = products.find((item) => item.id === Number(id))

  if (status === 'ready' && !product) return <NotFoundPage />
  if (!product) return null

  const percent = getDiscountPercent(product)

  return (
    <section className={`container ${styles.product}`}>
      <img src={BASE_URL + product.image} alt={product.title} className={styles.image} />
      <div>
        <h1 className={styles.title}>{product.title}</h1>
        <div className={styles.prices}>
          <span className={styles.price}>${getFinalPrice(product)}</span>
          {percent > 0 && (
            <>
              <span className={styles.oldPrice}>${product.price}</span>
              <span className={styles.badge}>-{percent}%</span>
            </>
          )}
        </div>
        <div className={styles.actions}>
          <Counter
            count={count}
            onDecrement={() => setCount(Math.max(1, count - 1))}
            onIncrement={() => setCount(count + 1)}
          />
          <Button
            className={styles.addButton}
            onClick={() => dispatch(addToCart({ product, count }))}
          >
            Add to cart
          </Button>
        </div>
        <h3 className={styles.descriptionTitle}>Description</h3>
        <p className={styles.description}>{product.description}</p>
      </div>
    </section>
  )
}

export default ProductPage
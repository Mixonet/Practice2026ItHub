import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import { BASE_URL } from '../../utils/constants'
import { getFinalPrice, getDiscountPercent } from '../../utils/price'
import Button from '../Button'
import styles from './styles.module.css'

function ProductCard({ product }) {
  const dispatch = useDispatch()
  const inCart = useSelector((state) =>
    state.cart.items.some((item) => item.id === product.id)
  )
  const percent = getDiscountPercent(product)

  const handleAdd = (event) => {
    event.preventDefault()
    if (!inCart) {
      dispatch(addToCart({ product }))
    }
  }

  return (
    <Link to={`/products/${product.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={BASE_URL + product.image} alt={product.title} className={styles.image} />
        {percent > 0 && <span className={styles.badge}>-{percent}%</span>}
        <Button
          variant={inCart ? 'outlined' : 'green'}
          className={styles.addButton}
          onClick={handleAdd}
        >
          {inCart ? 'Added' : 'Add to cart'}
        </Button>
      </div>
      <div className={styles.info}>
        <p className={styles.title}>{product.title}</p>
        <div className={styles.prices}>
          <span className={styles.price}>${getFinalPrice(product)}</span>
          {percent > 0 && <span className={styles.oldPrice}>${product.price}</span>}
        </div>
      </div>
    </Link>
  )
}

export default ProductCard
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { changeCount, removeFromCart } from '../../store/slices/cartSlice'
import { BASE_URL } from '../../utils/constants'
import { getFinalPrice, getDiscountPercent } from '../../utils/price'
import Counter from '../Counter'
import styles from './styles.module.css'

function CartItem({ item }) {
  const dispatch = useDispatch()

  return (
    <div className={styles.item}>
      <img src={BASE_URL + item.image} alt={item.title} className={styles.image} />
      <div className={styles.info}>
        <div className={styles.top}>
          <Link to={`/products/${item.id}`} className={styles.title}>{item.title}</Link>
          <button
            type="button"
            className={styles.remove}
            aria-label="Remove"
            onClick={() => dispatch(removeFromCart(item.id))}
          >
            ×
          </button>
        </div>
        <div className={styles.bottom}>
          <Counter
            count={item.count}
            onDecrement={() => dispatch(changeCount({ id: item.id, delta: -1 }))}
            onIncrement={() => dispatch(changeCount({ id: item.id, delta: 1 }))}
          />
          <span className={styles.price}>${getFinalPrice(item) * item.count}</span>
          {getDiscountPercent(item) > 0 && (
            <span className={styles.oldPrice}>${item.price * item.count}</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default CartItem
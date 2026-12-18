import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '../../store/slices/cartSlice'
import { getFinalPrice } from '../../utils/price'
import SectionTitle from '../../components/SectionTitle'
import CartItem from '../../components/CartItem'
import UserForm from '../../components/UserForm'
import Button from '../../components/Button'
import Modal from '../../components/Modal'
import styles from './styles.module.css'

function CartPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector((state) => state.cart.items)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const itemsCount = items.reduce((sum, item) => sum + item.count, 0)
  const total = items.reduce((sum, item) => sum + getFinalPrice(item) * item.count, 0)

  const closeModal = () => {
    setOrderPlaced(false)
    dispatch(clearCart())
  }

  return (
    <section className={`container ${styles.page}`}>
      <SectionTitle title="Shopping cart" linkTo="/products" linkText="Back to the store" />

      {items.length === 0 ? (
        <div className={styles.empty}>
          <p>Looks like you have no items in your basket currently.</p>
          <Button onClick={() => navigate('/products')}>Continue Shopping</Button>
        </div>
      ) : (
        <div className={styles.content}>
          <div className={styles.items}>
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <div className={styles.order}>
            <h3 className={styles.orderTitle}>Order details</h3>
            <p className={styles.count}>{itemsCount} items</p>
            <div className={styles.total}>
              <span>Total</span>
              <span className={styles.sum}>${total.toFixed(2).replace('.', ',')}</span>
            </div>
            <UserForm
              endpoint="/order/send"
              extraData={{ products: items }}
              buttonText="Order"
              successText="The Order is Placed"
              onSuccess={() => setOrderPlaced(true)}
            />
          </div>
        </div>
      )}

      {orderPlaced && (
        <Modal title="Congratulations!" onClose={closeModal}>
          <p>Your order has been successfully placed on the website.</p>
          <p>A manager will contact you shortly to confirm your order.</p>
        </Modal>
      )}
    </section>
  )
}

export default CartPage
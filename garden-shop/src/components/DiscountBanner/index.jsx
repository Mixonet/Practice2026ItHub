import UserForm from '../UserForm'
import styles from './styles.module.css'

function DiscountBanner() {
  return (
    <section className="container">
      <div className={styles.banner}>
        <h2 className={styles.title}>5% off on the first order</h2>
        <div className={styles.content}>
          <div className={styles.form}>
            <UserForm
              endpoint="/sale/send"
              buttonText="Get a discount"
              successText="Request Submitted"
              onGreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default DiscountBanner
import { useNavigate } from 'react-router-dom'
import Button from '../Button'
import styles from './styles.module.css'

function Banner() {
  const navigate = useNavigate()

  return (
    <section className={styles.banner}>
      <div className="container">
        <h1 className={styles.title}>
          Amazing Discounts
          <br />
          on Garden Products!
        </h1>
        <Button onClick={() => navigate('/sales')}>Check out</Button>
      </div>
    </section>
  )
}

export default Banner
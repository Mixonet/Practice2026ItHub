import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button'
import styles from './styles.module.css'

function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <section className={`container ${styles.page}`}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page Not Found</h1>
      <p className={styles.text}>
        We are sorry, the page you requested could not be found.
        <br />
        Please go back to the homepage.
      </p>
      <Button onClick={() => navigate('/')}>Go Home</Button>
    </section>
  )
}

export default NotFoundPage
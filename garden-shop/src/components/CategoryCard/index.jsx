import { Link } from 'react-router-dom'
import { BASE_URL } from '../../utils/constants'
import styles from './styles.module.css'

function CategoryCard({ category }) {
  return (
    <Link to={`/categories/${category.id}`} className={styles.card}>
      <img src={BASE_URL + category.image} alt={category.title} className={styles.image} />
      <p className={styles.title}>{category.title}</p>
    </Link>
  )
}

export default CategoryCard
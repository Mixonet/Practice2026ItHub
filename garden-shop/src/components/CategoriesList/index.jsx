import { useSelector } from 'react-redux'
import CategoryCard from '../CategoryCard'
import styles from './styles.module.css'

function CategoriesList({ limit }) {
  const categories = useSelector((state) => state.categories.list)
  const shownCategories = limit ? categories.slice(0, limit) : categories

  return (
    <div className={styles.list}>
      {shownCategories.map((category) => (
        <CategoryCard key={category.id} category={category} />
      ))}
    </div>
  )
}

export default CategoriesList
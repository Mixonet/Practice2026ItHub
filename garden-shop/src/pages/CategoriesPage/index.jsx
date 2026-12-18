import SectionTitle from '../../components/SectionTitle'
import CategoriesList from '../../components/CategoriesList'
import styles from './styles.module.css'

function CategoriesPage() {
  return (
    <section className={`container ${styles.page}`}>
      <SectionTitle title="Categories" />
      <CategoriesList />
    </section>
  )
}

export default CategoriesPage
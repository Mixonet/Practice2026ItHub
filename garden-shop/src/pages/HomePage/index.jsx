import { useSelector } from 'react-redux'
import Banner from '../../components/Banner'
import SectionTitle from '../../components/SectionTitle'
import CategoriesList from '../../components/CategoriesList'
import DiscountBanner from '../../components/DiscountBanner'
import ProductsList from '../../components/ProductsList'
import styles from './styles.module.css'

function HomePage() {
  const products = useSelector((state) => state.products.list)
  const saleProducts = products.filter((product) => product.discont_price).slice(0, 4)

  return (
    <>
      <Banner />
      <section className={`container ${styles.section}`}>
        <SectionTitle title="Categories" linkTo="/categories" linkText="All categories" />
        <CategoriesList limit={4} />
      </section>
      <DiscountBanner />
      <section className={`container ${styles.section}`}>
        <SectionTitle title="Sale" linkTo="/sales" linkText="All sales" />
        <ProductsList products={saleProducts} />
      </section>
    </>
  )
}

export default HomePage
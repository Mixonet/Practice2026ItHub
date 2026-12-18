
import { Link } from 'react-router-dom'
import styles from './styles.module.css'

function SectionTitle({ title, linkTo, linkText }) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>{title}</h2>
      {linkTo && (
        <>
          <span className={styles.line} />
          <Link to={linkTo} className={styles.link}>{linkText}</Link>
        </>
      )}
    </div>
  )
}

export default SectionTitle
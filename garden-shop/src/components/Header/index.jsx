import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import logo from '../../assets/logo.svg'
import cartIcon from '../../assets/cart.svg'
import styles from './styles.module.css'

const links = [
  { to: '/', label: 'Main Page' },
  { to: '/categories', label: 'Categories' },
  { to: '/products', label: 'All products' },
  { to: '/sales', label: 'All sales' },
]

function Header() {
  const count = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.count, 0)
  )

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/">
          <img src={logo} alt="Garden shop" className={styles.logo} />
        </Link>
        <nav className={styles.nav}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? styles.active : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/cart" className={styles.cart}>
          <img src={cartIcon} alt="Cart" />
          {count > 0 && <span className={styles.badge}>{count}</span>}
        </Link>
      </div>
    </header>
  )
}

export default Header
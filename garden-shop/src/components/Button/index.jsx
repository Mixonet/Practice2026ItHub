import styles from './styles.module.css'

function Button({ children, variant = 'green', className = '', ...props }) {
  return (
    <button className={`${styles.button} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button
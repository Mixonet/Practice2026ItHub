import styles from './styles.module.css'

function Counter({ count, onDecrement, onIncrement }) {
  return (
    <div className={styles.counter}>
      <button type="button" className={styles.button} onClick={onDecrement}>-</button>
      <span className={styles.count}>{count}</span>
      <button type="button" className={styles.button} onClick={onIncrement}>+</button>
    </div>
  )
}

export default Counter
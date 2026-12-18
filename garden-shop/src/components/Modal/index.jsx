import styles from './styles.module.css'

function Modal({ title, children, onClose }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(event) => event.stopPropagation()}>
        <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
          ×
        </button>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.text}>{children}</div>
      </div>
    </div>
  )
}

export default Modal
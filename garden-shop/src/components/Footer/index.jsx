import styles from './styles.module.css'

function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <h2 className={styles.title}>Contact</h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <span className={styles.label}>Phone</span>
          <a href="tel:+74993506604" className={styles.value}>+7 (499) 350-66-04</a>
        </div>
        <div className={styles.card}>
          <span className={styles.label}>Socials</span>
          <div className={styles.socials}>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.whatsapp.com" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
        <div className={styles.card}>
          <span className={styles.label}>Address</span>
          <span className={styles.value}>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</span>
        </div>
        <div className={styles.card}>
          <span className={styles.label}>Working Hours</span>
          <span className={styles.value}>24 hours a day</span>
        </div>
      </div>
      <iframe
        className={styles.map}
        title="Map"
        loading="lazy"
        src="https://www.google.com/maps?q=Dubininskaya+Ulitsa+96,+Moscow&output=embed"
      />
    </footer>
  )
}

export default Footer
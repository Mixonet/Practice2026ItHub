import styles from './styles.module.css'

function ProductsFilter({ filters, onChange, showDiscountFilter = true }) {
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    onChange({ ...filters, [name]: type === 'checkbox' ? checked : value })
  }

  return (
    <div className={styles.filter}>
      <div className={styles.group}>
        <span className={styles.label}>Price</span>
        <input
          type="number"
          name="from"
          min="0"
          placeholder="from"
          value={filters.from}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="number"
          name="to"
          min="0"
          placeholder="to"
          value={filters.to}
          onChange={handleChange}
          className={styles.input}
        />
      </div>

      {showDiscountFilter && (
        <label className={styles.group}>
          <span className={styles.label}>Discounted items</span>
          <input
            type="checkbox"
            name="discounted"
            checked={filters.discounted}
            onChange={handleChange}
            className={styles.checkbox}
          />
        </label>
      )}

      <label className={styles.group}>
        <span className={styles.label}>Sorted</span>
        <select name="sort" value={filters.sort} onChange={handleChange} className={styles.select}>
          <option value="default">by default</option>
          <option value="newest">newest</option>
          <option value="priceDesc">price: high-low</option>
          <option value="priceAsc">price: low-high</option>
        </select>
      </label>
    </div>
  )
}

export default ProductsFilter
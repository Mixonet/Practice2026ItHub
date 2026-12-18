import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { BASE_URL } from '../../utils/constants'
import Button from '../Button'
import styles from './styles.module.css'

function UserForm({ endpoint, extraData = {}, buttonText, successText, onGreen = false, onSuccess }) {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async (data) => {
    try {
      const response = await fetch(BASE_URL + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, ...extraData }),
      })
      const result = await response.json()
      if (result.status === 'OK') {
        setSubmitted(true)
        reset()
        if (onSuccess) onSuccess()
      }
    } catch (error) {
      alert('Server is not available. Please try again later.')
    }
  }

  let buttonVariant = onGreen ? 'white' : 'green'
  if (submitted) buttonVariant = 'outlined'

  return (
    <form
      className={`${styles.form} ${onGreen ? styles.onGreen : ''}`}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <input
        className={styles.input}
        placeholder="Name"
        {...register('name', { required: 'Enter your name' })}
      />
      {errors.name && <span className={styles.error}>{errors.name.message}</span>}

      <input
        className={styles.input}
        type="tel"
        placeholder="Phone number"
        {...register('phone', {
          required: 'Enter your phone number',
          pattern: { value: /^\+?\d{10,15}$/, message: 'Example: +74993506604' },
        })}
      />
      {errors.phone && <span className={styles.error}>{errors.phone.message}</span>}

      <input
        className={styles.input}
        type="email"
        placeholder="Email"
        {...register('email', {
          required: 'Enter your email',
          pattern: { value: /^\S+@\S+\.\S+$/, message: 'Wrong email format' },
        })}
      />
      {errors.email && <span className={styles.error}>{errors.email.message}</span>}

      <Button
        type="submit"
        variant={buttonVariant}
        className={styles.button}
        disabled={submitted || isSubmitting}
      >
        {submitted ? successText : buttonText}
      </Button>
    </form>
  )
}

export default UserForm
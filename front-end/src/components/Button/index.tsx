import styles from './Button.module.css'

type Props = {
  label: string
  onClick: () => void
}

function Button({label, onClick}: Props) {
  return (
    <button onClick={onClick} type="button" className={styles.button}>
      {label}
    </button>
  )
}

export default Button

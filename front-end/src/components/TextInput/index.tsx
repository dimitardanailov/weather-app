import React from 'react'
import styles from './TextInput.module.css'

type Props = {
  value: string
  onChange?: (newValue: string) => void
}

function TextInput({value, onChange}: Props) {
  return (
    <input
      className={styles.input}
      type="text"
      value={value}
      onChange={e => onChange?.(e.target.value)}
    />
  )
}

export default TextInput

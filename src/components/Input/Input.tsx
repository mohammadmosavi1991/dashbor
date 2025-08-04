import React, { forwardRef } from 'react';
import styles from './Input.module.scss';

type Props = {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
};

const Input = forwardRef<HTMLInputElement, Props>(({ label, value, onChange, error }, ref) => (
  <div className={styles.inputWrapper}>
    <label>{label}</label>
    <input ref={ref} value={value} onChange={onChange} />
    {error && <span className={styles.error}>{error}</span>}
  </div>
));

export default Input;
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import Input from '@/components/Input/Input';
import Button from '@/components/Button/Button';
import styles from './auth.module.scss';

const phoneSchema = z.string().regex(/^09\d{9}$/, 'شماره موبایل معتبر نیست');

export default function AuthPage() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    const validation = phoneSchema.safeParse(phone);
    if (!validation.success) {
      setError(validation.error.errors[0].message);
      return;
    }

    try {
      const res = await fetch('/api.json');
      const data = await res.json();
      const user = data.results[0];
      localStorage.setItem('user', JSON.stringify(user));
      router.push('/dashboard');
    } catch {
      setError('خطا در دریافت اطلاعات کاربر');
    }
  };

  return (
    <div className={styles.container}>
      <h1>ورود</h1>
      <Input label="شماره موبایل" value={phone} onChange={(e) => setPhone(e.target.value)} error={error} />
      <Button onClick={handleLogin}>ورود</Button>
    </div>
  );
}
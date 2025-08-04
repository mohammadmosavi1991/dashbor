'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './dashboard.module.scss';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const item = localStorage.getItem('user');
    if (!item) {
      router.push('/auth');
    } else {
      setUser(JSON.parse(item));
    }
  }, []);

  if (!user) return null;

  return (
    <div className={styles.container}>
      <h1>Welcome to the Dashboard</h1>
      <p>{user.name?.title} {user.name?.first} {user.name?.last}</p>
      <img src={user.picture?.large} alt="user" />
    </div>
  );
}
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './auth.module.css';

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Initialize dummy data in localStorage if it doesn't exist
  useEffect(() => {
    const existingUsers = localStorage.getItem('dummyUsers');
    if (!existingUsers) {
      localStorage.setItem('dummyUsers', JSON.stringify([
        { email: 'test@mail.com', password: 'password123', name: 'Test User' }
      ]));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password || (!isLogin && !name)) {
      setErrorMsg('Harap isi semua kolom.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('dummyUsers') || '[]');

    if (isLogin) {
      // Handle Login
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        setSuccessMsg(`Login berhasil! Selamat datang, ${user.name}.`);
        setTimeout(() => router.push('/recipe'), 1500);
      } else {
        setErrorMsg('Email atau password salah.');
      }
    } else {
      // Handle Register
      const userExists = users.some(u => u.email === email);
      if (userExists) {
        setErrorMsg('Email sudah terdaftar. Silakan gunakan email lain atau login.');
      } else {
        const newUser = { email, password, name };
        users.push(newUser);
        localStorage.setItem('dummyUsers', JSON.stringify(users));
        localStorage.setItem('loggedInUser', JSON.stringify(newUser));
        setSuccessMsg('Registrasi berhasil! Mengarahkan ke halaman resep...');
        setTimeout(() => router.push('/recipe'), 1500);
      }
    }
  };

  const handleToggle = (toLogin) => {
    setIsLogin(toLogin);
    setErrorMsg('');
  };

  return (
    <div className={styles.pageContainer}>
      {successMsg && (
        <div className={styles.toast}>
          <div className={styles.toastContent}>
            <span className={styles.toastIcon}>✅</span>
            <p>{successMsg}</p>
          </div>
        </div>
      )}

      <div className={styles.backgroundPattern}></div>
      
      <div className={styles.authWrapper}>
        <div className={styles.tabsContainer}>
          <div 
            className={`${styles.slider} ${!isLogin ? styles.sliderRight : ''}`}
          ></div>
          <button 
            className={`${styles.tab} ${isLogin ? styles.tabActive : ''}`}
            onClick={() => handleToggle(true)}
            type="button"
          >
            LOGIN
          </button>
          <button 
            className={`${styles.tab} ${!isLogin ? styles.tabActive : ''}`}
            onClick={() => handleToggle(false)}
            type="button"
          >
            REGISTER
          </button>
        </div>
        
        <div className={styles.formContainer}>
          <form className={styles.form} onSubmit={handleSubmit}>
            {errorMsg && (
              <div style={{ color: '#d9534f', fontSize: '0.9rem', textAlign: 'center', fontWeight: 'bold' }}>
                {errorMsg}
              </div>
            )}
            
            {!isLogin && (
              <div className={`${styles.inputGroup} animate-fade-in`}>
                <label htmlFor="name">Nama :</label>
                <input 
                  type="text" 
                  id="name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}
            
            <div className={styles.inputGroup}>
              <label htmlFor="email">E-mail :</label>
              <input 
                type="email" 
                id="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="password">Password :</label>
              <input 
                type="password" 
                id="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            
            <div className={styles.submitContainer}>
              <button type="submit" className={styles.submitBtn}>
                {isLogin ? 'Login' : 'Register'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

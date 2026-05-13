'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const loggedInUserStr = localStorage.getItem('loggedInUser');
    if (loggedInUserStr) {
      setUser(JSON.parse(loggedInUserStr));
    } else {
      setUser(null);
    }
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
    setIsDropdownOpen(false);
    router.push('/');
  };

  const getInitial = (name) => {
    if (!name) return 'U';
    return name.charAt(0).toUpperCase();
  };

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <Image 
            src="/images/logo.png" 
            alt="Masak Yuk Logo" 
            width={180} 
            height={90} 
            className={styles.logoImage}
            priority
          />
        </Link>
        <div className={styles.navLinksWrapper}>
          <ul className={styles.navLinks}>
            {!user && (
              <li><Link href="/" className={pathname === '/' ? styles.active : ''}>Home</Link></li>
            )}
            <li><Link href="/recipe" className={pathname === '/recipe' ? styles.active : ''}>Recipe</Link></li>
            <li><Link href="/meal-planner" className={pathname === '/meal-planner' ? styles.active : ''}>Meal Planner</Link></li>
          </ul>
        </div>
        {!user ? (
          <Link href="/auth" className={styles.ctaButton}>GET STARTED FOR FREE</Link>
        ) : (
          <div className={styles.profileContainer} ref={dropdownRef}>
            <button 
              className={styles.profileIcon} 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              title={user.name}
            >
              {getInitial(user.name)}
            </button>
            
            {isDropdownOpen && (
              <div className={styles.dropdownMenu}>
                <div className={styles.dropdownHeader}>
                  <div className={styles.dropdownAvatar}>
                    {getInitial(user.name)}
                  </div>
                  <div className={styles.dropdownUserInfo}>
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </div>
                </div>
                <div className={styles.dropdownDivider}></div>
                <Link href="/profile" className={styles.dropdownItem} onClick={() => setIsDropdownOpen(false)}>
                  Profile
                </Link>
                <button className={styles.dropdownItem} onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

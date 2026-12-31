import { NavLink, Outlet } from 'react-router-dom';
import { House, Store, UserRound } from 'lucide-react';
import { AppLayout } from './AppLayout';
import { MainContent } from './MainContent';
import styles from './AppShell.module.css';

const navigation = [
  { to: '/', label: 'Home', Icon: House, end: true },
  { to: '/shops', label: 'Shops', Icon: Store, end: false },
  { to: '/profile', label: 'Profile', Icon: UserRound, end: false },
];

export function AppShell() {
  return (
    <AppLayout>
      <MainContent>
        <Outlet />
      </MainContent>
      <nav className={styles.navigation} aria-label="Navigasi utama">
        {navigation.map(({ to, label, Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              [styles.item, isActive ? styles.active : ''].join(' ')
            }
          >
            <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </AppLayout>
  );
}

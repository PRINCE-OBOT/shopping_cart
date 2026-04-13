import styles from "./header.module.css";

import { NavLink, Outlet } from "react-router";

export default function Header() {
  return (
    <>
      <header className={styles.heading}>
        <NavLink to="/" data-testid="logo">
          <svg
            width="120"
            height="120"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.logo}
          >
            <path
              d="M3 3H5L6.6 12.59C6.74 13.36 7.41 14 8.2 14H17.55C18.28 14 18.91 13.5 19.05 12.79L20.88 6H6"
              stroke="#0EA5E9"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <circle cx="9" cy="20" r="1.5" fill="#0EA5E9" />
            <circle cx="17" cy="20" r="1.5" fill="#0EA5E9" />

            <path
              d="M6 6H21"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </NavLink>

        <nav className={styles.nav}>
          <NavLink to="/">
            <svg
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.icon}
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                stroke="currentColor"
                stroke-width="2"
              />

              <path
                d="M7 11L12 7L17 11"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />

              <rect
                x="7"
                y="11"
                width="10"
                height="7"
                rx="2"
                stroke="currentColor"
                stroke-width="2"
              />

              <rect
                x="10"
                y="14"
                width="4"
                height="4"
                rx="1"
                fill="currentColor"
              />
            </svg>
            Home
          </NavLink>
          <NavLink to="shop">
            <svg
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.icon}
            >
              <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="2" />

              <path
                d="M6 8H18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M7 8V12M10 8V12M13 8V12M16 8V12"
                stroke="currentColor"
                strokeWidth="1.5"
              />

              <rect
                x="9"
                y="13"
                width="6"
                height="6"
                rx="1.5"
                fill="currentColor"
              />
            </svg>
            Shop
          </NavLink>
          <NavLink to="cart">
            <svg
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.icon}
            >
              <path
                d="M2 6H6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <path
                d="M5 6H7L8.5 13C8.6 13.6 9.1 14 9.7 14H16.5C17.1 14 17.6 13.6 17.8 13L19 9H8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle cx="10" cy="18" r="1.5" fill="currentColor" />
              <circle cx="16" cy="18" r="1.5" fill="currentColor" />
            </svg>
            Cart
          </NavLink>
        </nav>
      </header>
      <Outlet />
    </>
  );
}

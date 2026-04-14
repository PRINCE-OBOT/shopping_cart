import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer_section}>
      <div className={styles.photo_credit}>
        Photo by
        <a href="https://unsplash.com/@mikepetrucci" target="_blank">
          Mike Petrucci
        </a>
        on
        <a href="https://unsplash.com" target="_blank">
          Unsplash
        </a>
      </div>
      <div className={styles.social_handle}>
        <a href="https://github.com/prince-obot/shopping_cart" target="_blank">
          <svg
            width="120"
            height="120"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.icon}
          >
            <path d="M12 2C6.48 2 2 6.58 2 12.26C2 16.77 4.87 20.57 8.84 21.9C9.34 22 9.52 21.68 9.52 21.4C9.52 21.15 9.51 20.39 9.5 19.5C6.73 20.13 6.14 18.24 6.14 18.24C5.68 17.03 5.03 16.72 5.03 16.72C4.12 16.07 5.1 16.09 5.1 16.09C6.1 16.17 6.63 17.14 6.63 17.14C7.52 18.71 8.97 18.27 9.54 18.01C9.63 17.34 9.89 16.89 10.18 16.63C7.97 16.37 5.65 15.47 5.65 11.6C5.65 10.5 6.03 9.6 6.7 8.9C6.6 8.64 6.26 7.62 6.8 6.25C6.8 6.25 7.64 5.97 9.5 7.2C10.29 6.98 11.15 6.87 12 6.87C12.85 6.87 13.71 6.98 14.5 7.2C16.36 5.97 17.2 6.25 17.2 6.25C17.74 7.62 17.4 8.64 17.3 8.9C17.97 9.6 18.35 10.5 18.35 11.6C18.35 15.48 16.02 16.36 13.8 16.62C14.16 16.94 14.48 17.57 14.48 18.55C14.48 19.95 14.47 21.08 14.47 21.4C14.47 21.68 14.65 22.01 15.16 21.9C19.13 20.56 22 16.77 22 12.26C22 6.58 17.52 2 12 2Z" />
          </svg>
          GitHub
        </a>
      </div>
    </footer>
  );
}

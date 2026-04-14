import { NavLink } from "react-router";
import styles from "./heroPage.module.css";
import { Footer } from "../footer/footer";

export default function HeroPage() {
  return (
    <section className={styles.heroPage_section} data-testid="hero_page">
      <div className={styles.top}>
        <h1 className={styles.heading}>Best deal for shopping...</h1>
        <p className={styles.heading_more_detail}>
          Get promos and special orders just for shopping here. <br /> Available
          for delivery 24 hours!.
        </p>
        <NavLink to="/shop" className={styles.shop_now_btn}>
          Shop now
        </NavLink>
      </div>
      <Footer />
    </section>
  );
}

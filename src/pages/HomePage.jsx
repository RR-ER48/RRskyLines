import { Link } from "react-router-dom";
import PageNav from "../components/PageNav";
import styles from "./HomePage.module.css";
function HomePage() {
  return (
    <div className={styles.hero}>
      <PageNav />
      <section className={styles.section}>
        <p className={styles.tagline}>✈ Your Journey, Tracked in the Sky.</p>
        <h1 className={styles.h1}>
          Explore the World, <br />
          <span> One Flight at a Time.</span>
        </h1>
        <p className={styles.description}>
          Discover flights, explore destinations, and stay updated with
          real-time flight information. Whether you're planning your next
          journey or tracking a flight, RRskyLines keeps you connected to the
          skies.
        </p>
        <div className={styles.btnContainer}>
          <Link to="/login">
            {" "}
            <button className={styles.primaryBtn}>
              Search Flights <span>↗</span>
            </button>
          </Link>
          <button className={styles.secondaryBtn}>
            Explore More <span>➡️</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export default HomePage;

// https://api.aviationstack.com/v1/airlines
//     ? access_key = 65147c1bc315c54ea4ba2621b7c05638
//     & search = american

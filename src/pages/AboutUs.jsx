import PageNav from "../components/PageNav";
import styles from "./AboutUs.module.css";

function AboutUs() {
  return (
    <div>
      <PageNav />
      <section className={styles.section}>
        <div>
          <h2 className={styles.h2}>
            Connecting Journeys, One Flight at a Time.
          </h2>
          <p>
            RRskyLines is designed to make flight information easier to explore
            and understand. Our platform helps travellers discover flights,
            check flight details, and stay informed about their journeys.
          </p>

          <p>
            Whether you're tracking a flight, exploring destinations, or
            checking departure and arrival information, RRskyLines brings
            essential flight information together in one place.
          </p>
          <p>
            <strong>Our goal is simple</strong>: Make every journey more
            informed, connected, and convenient.
          </p>
        </div>
        <img src="../about.jpg" alt="about our airlines" />
      </section>
    </div>
  );
}

export default AboutUs;

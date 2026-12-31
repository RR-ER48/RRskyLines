import styles from "./Flights.module.css";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    // weekday: "long",
  }).format(new Date(date));

function Flights({ data }) {
  // console.log(data);

  return (
    <li className={styles.flightCard}>
      <p className={styles.date}>
        {" "}
        {/* 1st Row */}
        Date: <strong>{formatDate(data.flight_date)}</strong>
      </p>
      <div className={styles.detail}>
        {/* 2nd Row */}
        <p>
          Flight Number:
          <span>
            <strong>{data.flight.number}</strong>
          </span>
        </p>
        <p className={styles.airline}>
          <strong>{data.airline.name}</strong>
        </p>
      </div>
      <div className={styles.route}>
        {/* 3rd Row */}
        <div>
          <span>🛫Departure</span>
          <h3>{data.departure.iata}</h3>
          <p> {data.departure.airport}</p>
        </div>
        <div className={styles.plane}>✈</div>
        <div>
          <span>🛬Arrival</span>
          <h3> {data.arrival.iata}</h3>
          <p> {data.arrival.airport}</p>
        </div>
      </div>
      <p className={styles.status}>
        {/*4th Row */}
        <span> Status</span> : <strong>{data.flight_status}</strong>
      </p>
    </li>
  );
}

export default Flights;
